import React, { useState, useEffect } from 'react';
import { Bot } from 'lucide-react';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { toast } from '../utils/toast';
import axios from 'axios';

const api = axios.create({
	baseURL: process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001',
	headers: { 'Content-Type': 'application/json' },
});

const Menu: React.FC = () => {
	const [menuItems, setMenuItems] = useState<any[]>([]);
	const [categories, setCategories] = useState<string[]>([]);
	const [selectedCategory, setSelectedCategory] = useState('all');
	const [searchTerm, setSearchTerm] = useState('');
	const [loading, setLoading] = useState(true);
	const [aiRecommendations, setAiRecommendations] = useState<any[]>([]);
	const { addToCart } = useCart();
	const { user } = useAuth();

	useEffect(() => {
		fetchMenuItems();
		fetchCategories();
		if (user) fetchAIRecommendations();
		// eslint-disable-next-line
	}, [user]);

	const fetchMenuItems = async () => {
		try {
			const response = await api.get('/api/menu');
			setMenuItems(response.data);
		} catch (error) {
			toast.error('Erreur lors du chargement du menu');
		} finally {
			setLoading(false);
		}
	};

	const fetchCategories = async () => {
		try {
			const response = await api.get('/api/menu/categories');
			setCategories(['all', ...response.data.categories]);
		} catch (error) {
			// handle error
		}
	};

	const fetchAIRecommendations = async () => {
		try {
			const response = await api.post('/api/ai/recommendations', {
				user_id: user.id,
				preferences: {}
			});
			if (response.data.status === 'success') {
				setAiRecommendations(response.data.recommendations.recommended_items || []);
			}
		} catch (error) {
			// handle error
		}
	};

	const filteredItems = menuItems.filter(item => {
		const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
		const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
												 item.description.toLowerCase().includes(searchTerm.toLowerCase());
		return matchesCategory && matchesSearch && item.available;
	});

	if (loading) {
		return (
			<div className="flex justify-center items-center min-h-screen">
				<LoadingSpinner size="large" />
			</div>
		);
	}

	return (
		<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
			<h1 className="text-3xl font-bold mb-8">Notre Menu</h1>
			{/* AI Recommendations */}
			{aiRecommendations.length > 0 && (
				<div className="mb-8 p-6 ai-card">
					<h2 className="text-xl font-bold mb-4 flex items-center text-orange-800">
						<Bot className="w-6 h-6 mr-3" />
						Recommandations IA pour vous
					</h2>
					<div className="grid md:grid-cols-3 gap-4">
						{aiRecommendations.slice(0, 3).map((rec, index) => (
							<div key={index} className="bg-white p-4 rounded-lg shadow-sm">
								<h3 className="font-medium">{rec.name}</h3>
								<p className="text-sm text-gray-600 mt-1">{rec.reason}</p>
								<div className="mt-2">
									<span className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded">
										Confiance: {(rec.confidence_score * 100).toFixed(0)}%
									</span>
								</div>
							</div>
						))}
					</div>
				</div>
			)}
			{/* Search and Filters */}
			<div className="mb-8 space-y-4">
				<div className="flex flex-col md:flex-row gap-4">
					<input
						type="text"
						placeholder="Rechercher un plat..."
						value={searchTerm}
						onChange={(e) => setSearchTerm(e.target.value)}
						className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
					/>
				</div>
				<div className="flex flex-wrap gap-2">
					{categories.map(category => (
						<button
							key={category}
							onClick={() => setSelectedCategory(category)}
							className={`px-4 py-2 rounded-lg transition-colors ${
								selectedCategory === category
									? 'bg-orange-600 text-white'
									: 'bg-slate-200 text-slate-700 hover:bg-slate-300'
							}`}
						>
							{category === 'all' ? 'Tous' : category}
						</button>
					))}
				</div>
			</div>
			{/* Menu Items */}
			<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
				{filteredItems.map(item => (
					<div key={item.id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
						<img
							src={item.image_url}
							alt={item.name}
							className="w-full h-48 object-cover"
						/>
						<div className="p-6">
							<div className="flex justify-between items-start mb-2">
								<h3 className="text-xl font-bold text-slate-800">{item.name}</h3>
								<span className="badge-secondary">
									{item.category}
								</span>
							</div>
							<p className="text-slate-600 mb-4">{item.description}</p>
							<div className="flex justify-between items-center">
								<span className="text-2xl font-bold text-orange-600">{item.price.toFixed(2)} Fcfa</span>
								<button
									onClick={() => addToCart(item)}
									className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors"
								>
									Ajouter
								</button>
							</div>
						</div>
					</div>
				))}
			</div>
			{filteredItems.length === 0 && (
				<div className="text-center py-12">
					<img 
						src="https://res.cloudinary.com/dq2hgwhux/image/upload/v1752350027/Eria_logo-removebg-preview_b6vihc.png" 
						alt="Aucun plat" 
						className="w-16 h-16 mx-auto mb-4 object-contain opacity-40"
					/>
					<p className="text-gray-500 mt-4">Aucun plat trouvé</p>
				</div>
			)}
		</div>
	);
};

export default Menu;
