import React, { useState } from 'react';
import { LoadingSpinner } from '../common/LoadingSpinner';
import { toast } from '../../utils/toast';
import axios from 'axios';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface PaymentModalProps {
  cartItems: CartItem[];
  total: number;
  onClose: () => void;
  onSuccess: () => void;
}

const api = axios.create({
  baseURL: process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001',
  headers: { 'Content-Type': 'application/json' },
});

const PaymentModal: React.FC<PaymentModalProps> = ({ cartItems, total, onClose, onSuccess }) => {
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cash'>('card');
  const [loading, setLoading] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardName, setCardName] = useState('');

  const handlePayment = async () => {
    setLoading(true);
    try {
      // Create order first
      const orderData = {
        items: cartItems.map(item => ({
          menu_item_id: item.id,
          quantity: item.quantity,
          price: item.price
        })),
        total: total
      };
      const orderResponse = await api.post('/api/orders', orderData);
      const order = orderResponse.data;
      if (paymentMethod === 'cash') {
        toast.success('Commande créée ! Paiement en espèces à effectuer sur place.');
        onSuccess();
      } else {
        await new Promise(resolve => setTimeout(resolve, 2000));
        await api.put(`/api/orders/${order.id}/status?status=confirmed`);
        toast.success('Paiement réussi ! Votre commande a été confirmée.');
        onSuccess();
      }
    } catch (error) {
      toast.error('Erreur lors du paiement');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">Paiement</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">✕</button>
        </div>
        {/* Order Summary */}
        <div className="mb-6">
          <h3 className="font-medium mb-3">Résumé de la commande</h3>
          <div className="space-y-2 max-h-32 overflow-y-auto">
            {cartItems.map(item => (
              <div key={item.id} className="flex justify-between text-sm">
                <span>{item.name} x{item.quantity}</span>
                <span>{(item.price * item.quantity).toFixed(2)} Fcfa</span>
              </div>
            ))}
          </div>
          <div className="border-t pt-2 mt-2">
            <div className="flex justify-between font-bold">
              <span>Total:</span>
              <span className="text-orange-600">{total.toFixed(2)} Fcfa</span>
            </div>
          </div>
        </div>
        {/* Payment Method */}
        <div className="mb-6">
          <h3 className="font-medium mb-3">Méthode de paiement</h3>
          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="radio"
                value="card"
                checked={paymentMethod === 'card'}
                onChange={() => setPaymentMethod('card')}
                className="mr-2"
              />
              Carte bancaire
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                value="cash"
                checked={paymentMethod === 'cash'}
                onChange={() => setPaymentMethod('cash')}
                className="mr-2"
              />
              Espèces (sur place)
            </label>
          </div>
        </div>
        {/* Card Details */}
        {paymentMethod === 'card' && (
          <div className="mb-6 space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Nom sur la carte</label>
              <input
                type="text"
                value={cardName}
                onChange={e => setCardName(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Numéro de carte</label>
              <input
                type="text"
                value={cardNumber}
                onChange={e => setCardNumber(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="1234 5678 9012 3456"
                maxLength={19}
              />
            </div>
            <div className="flex space-x-4">
              <div className="flex-1">
                <label className="block text-sm font-medium mb-1">Date d'expiration</label>
                <input
                  type="text"
                  value={expiryDate}
                  onChange={e => setExpiryDate(e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="MM/YY"
                  maxLength={5}
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium mb-1">CVV</label>
                <input
                  type="text"
                  value={cvv}
                  onChange={e => setCvv(e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="123"
                  maxLength={3}
                />
              </div>
            </div>
          </div>
        )}
        {/* Payment Button */}
        <button
          onClick={handlePayment}
          disabled={loading}
          className="w-full bg-orange-600 text-white py-3 rounded-lg hover:bg-orange-700 disabled:opacity-50 transition-colors flex items-center justify-center"
        >
          {loading ? (
            <>
              <LoadingSpinner size="small" />
              <span className="ml-2">Traitement...</span>
            </>
          ) : (
            `Payer ${total.toFixed(2)} Fcfa`
          )}
        </button>
      </div>
    </div>
  );
};

export default PaymentModal;
