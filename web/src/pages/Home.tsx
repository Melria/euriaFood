import React, { useState, useEffect } from 'react';
import { Utensils, Bot, Zap, Smartphone } from 'lucide-react';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001',
  headers: { 'Content-Type': 'application/json' },
});

const Home: React.FC = () => {
  const [featuredItems, setFeaturedItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedItems = async () => {
      try {
        const response = await api.get('/api/menu');
        setFeaturedItems(response.data.slice(0, 3));
      } catch (error) {
        // handle error
      } finally {
        setLoading(false);
      }
    };
    fetchFeaturedItems();
  }, []);

  const scrollToMenu = () => {
    window.location.hash = 'menu';
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-600 to-red-600 text-white py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-6xl font-bold mb-6 flex flex-col md:flex-row items-center justify-center">
            <Utensils className="w-12 h-12 md:w-16 md:h-16 mb-2 md:mb-0 md:mr-4 text-white" />
            <span>EURIA Food</span>
          </h1>
          <p className="text-lg md:text-xl mb-8 opacity-90 px-4">
            Découvrez une expérience culinaire unique avec des recommandations personnalisées par intelligence artificielle
          </p>
          <button
            onClick={scrollToMenu}
            className="bg-white text-orange-600 px-6 md:px-8 py-3 md:py-4 rounded-lg text-base md:text-lg font-medium hover:bg-gray-100 transition-colors"
          >
            Voir le Menu
          </button>
        </div>
      </section>
      {/* Services Section */}
      <section className="py-8 md:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 md:mb-12">Nos Services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <div className="text-center p-4 md:p-6 card">
              <div className="flex justify-center mb-4">
                <div className="p-3 md:p-4 bg-gradient-to-br from-orange-500 to-red-500 rounded-full">
                  <Bot className="w-6 h-6 md:w-8 md:h-8 text-white" />
                </div>
              </div>
              <h3 className="text-lg md:text-xl font-bold mb-2 text-slate-800">Recommandations IA</h3>
              <p className="text-sm md:text-base text-slate-600">Des suggestions personnalisées basées sur vos préférences et votre historique</p>
            </div>
            <div className="text-center p-4 md:p-6 card">
              <div className="flex justify-center mb-4">
                <div className="p-3 md:p-4 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full">
                  <Zap className="w-6 h-6 md:w-8 md:h-8 text-white" />
                </div>
              </div>
              <h3 className="text-lg md:text-xl font-bold mb-2 text-slate-800">Prise en charge Rapide</h3>
              <p className="text-sm md:text-base text-slate-600">Prise en charge en 30 minutes ou moins</p>
            </div>
            <div className="text-center p-4 md:p-6 card sm:col-span-2 lg:col-span-1">
              <div className="flex justify-center mb-4">
                <div className="p-3 md:p-4 bg-gradient-to-br from-rose-500 to-pink-500 rounded-full">
                  <Smartphone className="w-6 h-6 md:w-8 md:h-8 text-white" />
                </div>
              </div>
              <h3 className="text-lg md:text-xl font-bold mb-2 text-slate-800">Commande Facile</h3>
              <p className="text-sm md:text-base text-slate-600">Interface intuitive pour commander en quelques clics</p>
            </div>
          </div>
        </div>
      </section>
      {/* Featured Menu */}
      <section className="py-8 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 md:mb-12">Plats Populaires</h2>
          {loading ? (
            <div className="flex justify-center">
              <LoadingSpinner size="large" />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {featuredItems.map(item => (
                <div key={item.id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                  <img
                    src={item.image_url}
                    alt={item.name}
                    className="w-full h-40 sm:h-48 object-cover"
                  />
                  <div className="p-4 md:p-6">
                    <h3 className="text-lg md:text-xl font-bold mb-2">{item.name}</h3>
                    <p className="text-sm md:text-base text-gray-600 mb-4">{item.description}</p>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                      <span className="text-xl md:text-2xl font-bold text-orange-600">{item.price.toFixed(2)} Fcfa</span>
                      <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-xs md:text-sm self-start sm:self-center">
                        {item.category}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
