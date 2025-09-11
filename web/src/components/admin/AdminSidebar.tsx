import React from 'react';
import { BarChart3, Package, ChefHat, Users, Calendar, Receipt, TrendingUp, LogOut } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface AdminSidebarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Tableau de bord', icon: <BarChart3 className="w-5 h-5" /> },
  { id: 'orders', label: 'Commandes', icon: <Package className="w-5 h-5" /> },
  { id: 'menu', label: 'Menu', icon: <ChefHat className="w-5 h-5" /> },
  { id: 'users', label: 'Utilisateurs', icon: <Users className="w-5 h-5" /> },
  { id: 'tables', label: 'Tables', icon: <Calendar className="w-5 h-5" /> },
  { id: 'inventory', label: 'Inventaire', icon: <Receipt className="w-5 h-5" /> },
  { id: 'reports', label: 'Rapports', icon: <TrendingUp className="w-5 h-5" /> }
];

const AdminSidebar: React.FC<AdminSidebarProps> = ({ currentPage, setCurrentPage }) => {
  const { logout } = useAuth();
  return (
    <div className="w-64 bg-white shadow-lg h-screen fixed left-0 top-0 z-30">
      <div className="p-6">
        <h1 className="text-xl font-bold text-orange-600 flex items-center">
          <img 
            src="https://res.cloudinary.com/dq2hgwhux/image/upload/v1752350027/Eria_logo-removebg-preview_b6vihc.png" 
            alt="EURIA Food Logo" 
            className="w-6 h-6 mr-2 object-contain"
          />
          Admin EURIA
        </h1>
      </div>
      <nav className="mt-6">
        {menuItems.map(item => (
          <button
            key={item.id}
            onClick={() => setCurrentPage(item.id)}
            className={`w-full flex items-center px-6 py-3 text-left hover:bg-slate-100 transition-colors ${
              currentPage === item.id ? 'bg-orange-100 text-orange-800 border-r-4 border-orange-600' : 'text-slate-700'
            }`}
          >
            <span className="mr-3">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>
      <div className="absolute bottom-0 w-full p-6">
        <button
          onClick={logout}
          className="w-full flex items-center px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
        >
          <LogOut className="w-5 h-5 mr-3" />
          Déconnexion
        </button>
      </div>
    </div>
  );
};

export default AdminSidebar;
