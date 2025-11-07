// src/components/partner/Analytics.jsx
import React, { useEffect, useState } from 'react';
import { partnerService } from '../../services/restaurantPartnerService'; 
import './Analytics.css';

const Analytics = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const response = await partnerService.getAnalytics("week");
        if (response.success) {
          setData(response.data);
        }
      } catch (err) {
        console.error("Error fetching analytics:", err);
      }
    };

    fetchAnalytics();
  }, []);

  if (!data) {
    return <p>Loading analytics...</p>;
  }

  const { revenue = [], orders = [], labels = [] } = data;

  // Find max values for scaling
  const maxRevenue = Math.max(...revenue, 1);
  const maxOrders = Math.max(...orders, 1);

  return (
    <div className="analytics">
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-blue-50 p-3 rounded">
          <h3 className="text-sm font-medium text-blue-800">Total Revenue</h3>
          <p className="text-2xl font-bold text-blue-600">
            ₹{revenue.reduce((sum, val) => sum + val, 0).toLocaleString()}
          </p>
        </div>
        <div className="bg-green-50 p-3 rounded">
          <h3 className="text-sm font-medium text-green-800">Total Orders</h3>
          <p className="text-2xl font-bold text-green-600">
            {orders.reduce((sum, val) => sum + val, 0)}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {labels.map((label, index) => (
          <div key={index} className="flex items-center">
            <span className="w-16 text-sm text-gray-600">{label}</span>
            <div className="flex-1 ml-2">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-blue-600">₹{revenue[index] || 0}</span>
                <span className="text-green-600">{orders[index] || 0} orders</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-500 h-2 rounded-full"
                  style={{ width: `${((revenue[index] || 0) / maxRevenue) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Analytics;
