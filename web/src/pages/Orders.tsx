import React, { useState, useEffect } from 'react';
import { Package } from 'lucide-react';
import { StatusBadge } from '../components/common/StatusBadge';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import axios from 'axios';

const api = axios.create({
	baseURL: process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001',
	headers: { 'Content-Type': 'application/json' },
});

const Orders: React.FC = () => {
	const [orders, setOrders] = useState<any[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		fetchOrders();
	}, []);

	const fetchOrders = async () => {
		try {
			const response = await api.get('/api/orders');
			setOrders(response.data);
		} catch (error) {
			// handle error
		} finally {
			setLoading(false);
		}
	};

	const downloadInvoice = async (orderId: string) => {
		// TODO: implement invoice download
	};

	const cancelOrder = async (orderId: string) => {
		// TODO: implement order cancellation
	};

	if (loading) {
		return (
			<div className="flex justify-center items-center min-h-screen">
				<LoadingSpinner size="large" />
			</div>
		);
	}

	return (
		<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
			<h1 className="text-3xl font-bold mb-8">Mes Commandes</h1>
			{orders.length === 0 ? (
				<div className="text-center py-12">
					<Package className="w-16 h-16 mx-auto text-slate-400 mb-4" />
					<p className="text-gray-500 mt-4">Aucune commande trouvée</p>
				</div>
			) : (
				<div className="space-y-6">
					{orders.map(order => (
						<div key={order.id} className="bg-white rounded-lg shadow-sm p-6">
							<div className="flex justify-between items-start mb-4">
								<div>
									<h3 className="text-lg font-bold">Commande #{order.id.slice(0, 8)}</h3>
									<p className="text-gray-600">
										{new Date(order.created_at).toLocaleDateString('fr-FR', {
											year: 'numeric',
											month: 'long',
											day: 'numeric',
											hour: '2-digit',
											minute: '2-digit'
										})}
									</p>
								</div>
								<StatusBadge status={order.status} />
							</div>
							<div className="mb-4">
								<h4 className="font-medium mb-2">Articles commandés:</h4>
								<div className="space-y-2">
									{order.items.map((item: any, index: number) => (
										<div key={index} className="flex justify-between text-sm">
											<span>{item.name || 'Article'} x{item.quantity}</span>
											<span>{(item.price * item.quantity).toFixed(2)} Fcfa</span>
										</div>
									))}
								</div>
							</div>
							<div className="flex justify-between items-center pt-4 border-t">
								<div className="text-lg font-bold">
									Total: {order.total.toFixed(2)} Fcfa
								</div>
								<div className="space-x-2">
									{order.status === 'pending' && (
										<button
											onClick={() => cancelOrder(order.id)}
											className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
										>
											Annuler
										</button>
									)}
									<button
										onClick={() => downloadInvoice(order.id)}
										className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
									>
										Télécharger Facture
									</button>
								</div>
							</div>
						</div>
					))}
				</div>
			)}
		</div>
	);
};

export default Orders;
