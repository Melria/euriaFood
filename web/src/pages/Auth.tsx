import React, { useState } from 'react';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { useAuth } from '../contexts/AuthContext';

const AuthPage: React.FC = () => {
	const [isLogin, setIsLogin] = useState(true);
	const [formData, setFormData] = useState({
		name: '',
		email: '',
		password: '',
		confirmPassword: ''
	});
	const [loading, setLoading] = useState(false);
	const { login, register } = useAuth();

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setLoading(true);
		try {
			if (isLogin) {
				await login(formData.email, formData.password);
			} else {
				if (formData.password !== formData.confirmPassword) {
					// handle error
					setLoading(false);
					return;
				}
				await register(formData.name, formData.email, formData.password);
				setIsLogin(true);
			}
		} catch (error) {
			// handle error
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-orange-600 to-red-600 flex items-center justify-center p-4">
			<div className="bg-white rounded-lg shadow-2xl p-8 w-full max-w-md">
				<div className="text-center mb-8">
					<h1 className="text-3xl font-bold text-slate-800 flex items-center">
						<img 
							src="https://res.cloudinary.com/dq2hgwhux/image/upload/v1752350027/Eria_logo-removebg-preview_b6vihc.png" 
							alt="EURIA Food Logo" 
							className="w-8 h-8 mr-3 object-contain"
						/>
						EURIA Food
					</h1>
					<p className="text-gray-600 mt-2">
						{isLogin ? 'Connectez-vous à votre compte' : 'Créez votre compte'}
					</p>
				</div>
				<form onSubmit={handleSubmit} className="space-y-4">
					{!isLogin && (
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">Nom complet</label>
							<input
								type="text"
								value={formData.name}
								onChange={e => setFormData({ ...formData, name: e.target.value })}
								className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
								required={!isLogin}
							/>
						</div>
					)}
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
						<input
							type="email"
							value={formData.email}
							onChange={e => setFormData({ ...formData, email: e.target.value })}
							className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
							required
						/>
					</div>
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-1">Mot de passe</label>
						<input
							type="password"
							value={formData.password}
							onChange={e => setFormData({ ...formData, password: e.target.value })}
							className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
							required
						/>
					</div>
					{!isLogin && (
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">Confirmer le mot de passe</label>
							<input
								type="password"
								value={formData.confirmPassword}
								onChange={e => setFormData({ ...formData, confirmPassword: e.target.value })}
								className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
								required={!isLogin}
							/>
						</div>
					)}
					<button
						type="submit"
						disabled={loading}
						className="w-full bg-orange-600 text-white py-3 rounded-lg hover:bg-orange-700 disabled:opacity-50 transition-colors flex items-center justify-center"
					>
						{loading ? (
							<>
								<LoadingSpinner size="small" />
								<span className="ml-2">Chargement...</span>
							</>
						) : (
							isLogin ? 'Se connecter' : 'S\'inscrire'
						)}
					</button>
				</form>
				<div className="mt-6 text-center">
					<button
						onClick={() => setIsLogin(!isLogin)}
						className="text-orange-600 hover:text-orange-700 transition-colors"
					>
						{isLogin ? 'Pas de compte ? S\'inscrire' : 'Déjà un compte ? Se connecter'}
					</button>
				</div>
			</div>
		</div>
	);
};

export default AuthPage;
