// src/components/partner/DashboardStats.jsx
import React from 'react';
import './DashboardStats.css';

const DashboardStats = ({ stats }) => {
  return (
    <div className="dashboard-stats grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <div className="stat-card bg-white p-4 rounded-lg shadow">
        <h3 className="text-lg font-semibold text-gray-600">Today's Orders</h3>
        <p className="text-3xl font-bold text-blue-600">{stats.todayOrders}</p>
      </div>
      <div className="stat-card bg-white p-4 rounded-lg shadow">
        <h3 className="text-lg font-semibold text-gray-600">Revenue</h3>
        <p className="text-3xl font-bold text-green-600">${stats.revenue}</p>
      </div>
      <div className="stat-card bg-white p-4 rounded-lg shadow">
        <h3 className="text-lg font-semibold text-gray-600">Pending Orders</h3>
        <p className="text-3xl font-bold text-yellow-600">{stats.pendingOrders}</p>
      </div>
      <div className="stat-card bg-white p-4 rounded-lg shadow">
        <h3 className="text-lg font-semibold text-gray-600">Average Rating</h3>
        <p className="text-3xl font-bold text-purple-600">{stats.avgRating}/5</p>
      </div>
    </div>
  );
};

export default DashboardStats;