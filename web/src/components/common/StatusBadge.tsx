import React from 'react';
import { Clock, CheckCircle, ChefHat, Package, X } from 'lucide-react';

interface StatusBadgeProps {
  status: string;
}

const statusConfig: Record<string, { color: string; icon: React.ReactNode; text: string }> = {
  pending: { color: 'badge-warning', icon: <Clock className="w-4 h-4" />, text: 'En attente' },
  confirmed: { color: 'badge-info', icon: <CheckCircle className="w-4 h-4" />, text: 'Confirmé' },
  preparing: { color: 'badge-secondary', icon: <ChefHat className="w-4 h-4" />, text: 'En préparation' },
  ready: { color: 'badge-success', icon: <CheckCircle className="w-4 h-4" />, text: 'Prêt' },
  delivered: { color: 'badge-success', icon: <Package className="w-4 h-4" />, text: 'Livré' },
  cancelled: { color: 'badge-error', icon: <X className="w-4 h-4" />, text: 'Annulé' },
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const config = statusConfig[status] || statusConfig.pending;
  return (
    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${config.color}`}>
      <span className="mr-1">{config.icon}</span>
      {config.text}
    </span>
  );
};
