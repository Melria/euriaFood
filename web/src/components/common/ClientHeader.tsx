import React, { useState } from 'react';
import { ShoppingCart, User, LogOut, Clock, Calendar, X } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';

const ClientHeader: React.FC = () => {
  const { user, logout } = useAuth();
  const { getTotalItems, setIsCartOpen } = useCart();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-xl md:text-2xl font-bold text-orange-600 flex items-center">
              <img 
                src="https://res.cloudinary.com/dq2hgwhux/image/upload/v1752350027/Eria_logo-removebg-preview_b6vihc.png" 
                alt="EURIA Food Logo" 
                className="w-6 h-6 md:w-8 md:h-8 mr-2 md:mr-3 object-contain"
              />
              <span className="hidden sm:block">EURIA Food</span>
              <span className="sm:hidden">EURIA</span>
            </h1>
          </div>
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-8">
            <a href="#home" className="text-gray-700 hover:text-orange-600 transition-colors">Accueil</a>
            <a href="#menu" className="text-gray-700 hover:text-orange-600 transition-colors">Menu</a>
            <a href="#orders" className="text-gray-700 hover:text-orange-600 transition-colors">Mes Commandes</a>
            <a href="#reservations" className="text-gray-700 hover:text-orange-600 transition-colors">Réservations</a>
          </nav>
          <div className="flex items-center space-x-2 md:space-x-4">
            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-gray-700 hover:text-orange-600 transition-colors"
            >
              <ShoppingCart className="w-5 h-5 md:w-6 md:h-6" />
              {getTotalItems() > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 md:w-6 md:h-6 flex items-center justify-center text-xs">
                  {getTotalItems()}
                </span>
              )}
            </button>
            {/* Desktop User Menu */}
            <div className="relative hidden md:block">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center space-x-2 text-gray-700 hover:text-orange-600 transition-colors"
              >
                <User className="w-6 h-6" />
                <span className="hidden lg:block">{user?.name}</span>
                <svg className="w-4 h-4 ml-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                  <div className="px-4 py-2 text-sm text-gray-700 border-b">
                    <div className="font-medium">{user?.name}</div>
                    <div className="text-gray-500">{user?.email}</div>
                  </div>
                  <a href="#profile" className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2">
                    <User className="w-4 h-4" />
                    <span>Mon Profil</span>
                  </a>
                  <a href="#orders" className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2">
                    <Clock className="w-4 h-4" />
                    <span>Mes Commandes</span>
                  </a>
                  <a href="#reservations" className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span>Mes Réservations</span>
                  </a>
                  <button
                    onClick={logout}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 flex items-center space-x-2"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Déconnexion</span>
                  </button>
                </div>
              )}
            </div>
            {/* Mobile Menu Button */}
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="md:hidden p-2 text-gray-700 hover:text-orange-600 transition-colors"
            >
              {showMobileMenu ? (
                <X className="w-6 h-6" />
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
        {/* Mobile Menu */}
        {showMobileMenu && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="space-y-2">
              <a 
                href="#home" 
                onClick={() => setShowMobileMenu(false)}
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-orange-600 transition-colors"
              >
                Accueil
              </a>
              <a 
                href="#menu" 
                onClick={() => setShowMobileMenu(false)}
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-orange-600 transition-colors"
              >
                Menu
              </a>
              <a 
                href="#orders" 
                onClick={() => setShowMobileMenu(false)}
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-orange-600 transition-colors"
              >
                Mes Commandes
              </a>
              <a 
                href="#reservations" 
                onClick={() => setShowMobileMenu(false)}
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-orange-600 transition-colors"
              >
                Réservations
              </a>
              <div className="border-t border-gray-200 pt-2">
                <a 
                  href="#profile" 
                  onClick={() => setShowMobileMenu(false)}
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-orange-600 transition-colors"
                >
                  Mon Profil
                </a>
                <button
                  onClick={() => { logout(); setShowMobileMenu(false); }}
                  className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100 transition-colors"
                >
                  Déconnexion
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default ClientHeader;
