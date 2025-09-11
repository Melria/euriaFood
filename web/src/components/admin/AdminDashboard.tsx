import React, { useState } from 'react';
import AdminSidebar from './AdminSidebar';

const AdminDashboard: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('dashboard');

  return (
    <div className="flex min-h-screen">
      <AdminSidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-1 ml-64 p-8">
        {/* Render the selected admin page here */}
        <h1 className="text-2xl font-bold mb-4">{currentPage === 'dashboard' ? 'Tableau de bord' : currentPage}</h1>
        {/* Add switch/case or conditional rendering for each admin page */}
        <div className="bg-white rounded-lg shadow p-6">Contenu de la page {currentPage}</div>
      </main>
    </div>
  );
};

export default AdminDashboard;
