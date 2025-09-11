import React, { useState, useEffect } from 'react';
import { Calendar } from 'lucide-react';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import axios from 'axios';

const api = axios.create({
	baseURL: process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001',
	headers: { 'Content-Type': 'application/json' },
});

const Reservations: React.FC = () => {
	const [reservations, setReservations] = useState<any[]>([]);
	const [tables, setTables] = useState<any[]>([]);
	const [loading, setLoading] = useState(true);
	const [showReservationForm, setShowReservationForm] = useState(false);

	useEffect(() => {
		fetchReservations();
		fetchTables();
	}, []);

	const fetchReservations = async () => {
		try {
			const response = await api.get('/api/reservations');
			setReservations(response.data);
		} catch (error) {
			// handle error
		} finally {
			setLoading(false);
		}
	};

	const fetchTables = async () => {
		try {
			const response = await api.get('/api/tables');
			setTables(response.data);
		} catch (error) {
			// handle error
		}
	};

	const cancelReservation = async (reservationId: string) => {
		// TODO: implement cancel reservation
	};

	return (
		<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
			<div className="flex justify-between items-center mb-8">
				<h1 className="text-3xl font-bold">Mes Réservations</h1>
				<button
					onClick={() => setShowReservationForm(true)}
					className="bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700 transition-colors"
				>
					Nouvelle Réservation
				</button>
			</div>
			{loading ? (
				<div className="flex justify-center items-center min-h-screen">
					<LoadingSpinner size="large" />
				</div>
			) : reservations.length === 0 ? (
				<div className="text-center py-12">
					<Calendar className="w-16 h-16 mx-auto text-slate-400 mb-4" />
					<p className="text-gray-500 mt-4">Aucune réservation trouvée</p>
				</div>
			) : (
				<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
					{reservations.map(reservation => (
						<div key={reservation.id} className="bg-white rounded-lg shadow-sm p-6">
							{/* Reservation details here */}
						</div>
					))}
				</div>
			)}
			{showReservationForm && (
				<div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
					<div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
						{/* Reservation form goes here */}
						<button onClick={() => setShowReservationForm(false)} className="text-gray-500 hover:text-gray-700">✕</button>
					</div>
				</div>
			)}
		</div>
	);
};

export default Reservations;
