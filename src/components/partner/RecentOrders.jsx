// src/components/partner/RecentOrders.jsx
import React, { useState } from 'react';
import OrderCard from './OrderCard';
import './RecentOrders.css';

const RecentOrders = ({ orders }) => {
  const [filter, setFilter] = useState('all');
  
  const filteredOrders = filter === 'all' 
    ? orders 
    : orders.filter(order => order.status === filter);

  return (
    <div className="recent-orders bg-white p-4 rounded-lg shadow">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Recent Orders</h2>
        <div className="filter-buttons space-x-2">
          <button 
            className={`px-3 py-1 rounded ${filter === 'all' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button 
            className={`px-3 py-1 rounded ${filter === 'pending' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
            onClick={() => setFilter('pending')}
          >
            Pending
          </button>
          <button 
            className={`px-3 py-1 rounded ${filter === 'preparing' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
            onClick={() => setFilter('preparing')}
          >
            Preparing
          </button>
          <button 
            className={`px-3 py-1 rounded ${filter === 'delivered' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
            onClick={() => setFilter('delivered')}
          >
            Delivered
          </button>
        </div>
      </div>
      
      <div className="orders-list space-y-3">
        {filteredOrders.length > 0 ? (
          filteredOrders.map(order => (
            <OrderCard key={order.id} order={order} />
          ))
        ) : (
          <p className="text-center py-4 text-gray-500">No orders found</p>
        )}
      </div>
    </div>
  );
};

export default RecentOrders;