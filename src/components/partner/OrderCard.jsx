// src/components/partner/OrderCard.jsx
import React from 'react';
import './OrderCard.css';

const OrderCard = ({ order }) => {
  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'preparing': return 'bg-blue-100 text-blue-800';
      case 'ready': return 'bg-green-100 text-green-800';
      case 'delivered': return 'bg-gray-100 text-gray-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="order-card border rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="font-semibold">Order #{order.id}</h3>
          <p className="text-sm text-gray-500">{order.customerName}</p>
        </div>
        <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(order.status)}`}>
          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
        </span>
      </div>
      
      <div className="mb-3">
        <p className="text-sm">{order.items.length} items • ${order.totalAmount}</p>
        <p className="text-xs text-gray-500">{new Date(order.orderTime).toLocaleString()}</p>
      </div>
      
      <div className="flex justify-between">
        <button className="text-sm text-blue-500 hover:text-blue-700">View Details</button>
        {order.status === 'pending' && (
          <div className="space-x-2">
            <button className="px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600">
              Accept
            </button>
            <button className="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600">
              Reject
            </button>
          </div>
        )}
        {order.status === 'preparing' && (
          <button className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600">
            Mark as Ready
          </button>
        )}
      </div>
    </div>
  );
};

export default OrderCard;