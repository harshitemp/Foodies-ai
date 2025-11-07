import React, { useState, useEffect } from 'react';
import DashboardStats from '../../components/partner/DashboardStats';
import RecentOrders from '../../components/partner/RecentOrders';
import Analytics from '../../components/partner/Analytics'; 
import './RestaurantPartnerDashboard.css';

const RestaurantPartnerDashboard = () => {
  const [stats, setStats] = useState({
    todayOrders: 0,
    revenue: 0,
    pendingOrders: 0,
    avgRating: 0,
    completedOrders: 0

  });

  const [orders, setOrders] = useState([]);
  const [analyticsData, setAnalyticsData] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  // Simulate real-time data updates
  useEffect(() => {
    const fetchData = () => {
      // Mock data - in a real app, this would come from an API
      setStats({
        todayOrders: 24,
        revenue: 1256.89,
        pendingOrders: 8,
        avgRating: 4.2,
        completedOrders: 16
      });

      setOrders([
        {
          id: '1234',
          customerName: 'John Doe',
          status: 'pending',
          items: [
            { name: 'Butter Chicken', quantity: 2, price: 12.99 },
            { name: 'Garlic Naan', quantity: 3, price: 2.99 }
          ],
          totalAmount: 32.95,
          orderTime: new Date(),
          estimatedDelivery: '30-40 min'
        },
        {
          id: '1235',
          customerName: 'Jane Smith',
          status: 'preparing',
          items: [
            { name: 'Chicken Biryani', quantity: 1, price: 11.99 },
            { name: 'Mango Lassi', quantity: 1, price: 3.99 }
          ],
          totalAmount: 15.98,
          orderTime: new Date(Date.now() - 30 * 60000),
          estimatedDelivery: '20-30 min'
        },
        {
          id: '1236',
          customerName: 'Robert Johnson',
          status: 'delivered',
          items: [
            { name: 'Vegetable Curry', quantity: 1, price: 9.99 },
            { name: 'Rice', quantity: 1, price: 2.99 }
          ],
          totalAmount: 12.98,
          orderTime: new Date(Date.now() - 120 * 60000),
          deliveryTime: new Date(Date.now() - 60 * 60000)
        }
      ]);

      setAnalyticsData({
        revenue: [1200, 1900, 1500, 2100, 1800, 2500, 2200],
        orders: [45, 52, 38, 60, 48, 55, 62],
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
      });

      setIsLoading(false);
    };

    fetchData();

    // Simulate real-time updates
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        todayOrders: prev.todayOrders + Math.floor(Math.random() * 3),
        revenue: prev.revenue + (Math.random() * 50)
      }));
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(prev => 
      prev.map(order => 
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
    
    // Update stats based on status change
    if (newStatus === 'preparing') {
      setStats(prev => ({
        ...prev,
        pendingOrders: Math.max(0, prev.pendingOrders - 1)
      }));
    } else if (newStatus === 'delivered') {
      setStats(prev => ({
        ...prev,
        completedOrders: prev.completedOrders + 1,
        revenue: prev.revenue + orders.find(o => o.id === orderId)?.totalAmount
      }));
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="loader ease-linear rounded-full border-4 border-t-4 border-gray-200 h-12 w-12 mb-4"></div>
      </div>
    );
  }

  return (
    <div className="partner-dashboard space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <div className="text-sm text-gray-500">
          Last updated: {new Date().toLocaleTimeString()}
        </div>
      </div>
      
      <DashboardStats stats={stats} />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentOrders orders={orders} onUpdateOrderStatus={updateOrderStatus} />
        
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Revenue Analytics</h2>
          <Analytics/> 
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Top Menu Items</h3>
          <ul className="space-y-3">
            <li className="flex justify-between">
              <span>Butter Chicken</span>
              <span className="font-medium">42 orders</span>
            </li>
            <li className="flex justify-between">
              <span>Chicken Biryani</span>
              <span className="font-medium">38 orders</span>
            </li>
            <li className="flex justify-between">
              <span>Garlic Naan</span>
              <span className="font-medium">35 orders</span>
            </li>
            <li className="flex justify-between">
              <span>Paneer Tikka</span>
              <span className="font-medium">28 orders</span>
            </li>
            <li className="flex justify-between">
              <span>Mango Lassi</span>
              <span className="font-medium">25 orders</span>
            </li>
          </ul>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6 md:col-span-2">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Customer Reviews</h3>
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                  <span className="text-sm font-medium">JD</span>
                </div>
              </div>
              <div className="ml-4">
                <div className="flex items-center">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg
                        key={star}
                        className={`h-5 w-5 ${star <= 4 ? 'text-yellow-400' : 'text-gray-300'}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="ml-2 text-sm text-gray-500">2 days ago</span>
                </div>
                <p className="mt-1 text-sm text-gray-600">The butter chicken was amazing! Will definitely order again.</p>
                <p className="mt-1 text-sm font-medium">John Doe</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                  <span className="text-sm font-medium">JS</span>
                </div>
              </div>
              <div className="ml-4">
                <div className="flex items-center">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg
                        key={star}
                        className={`h-5 w-5 ${star <= 5 ? 'text-yellow-400' : 'text-gray-300'}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="ml-2 text-sm text-gray-500">5 days ago</span>
                </div>
                <p className="mt-1 text-sm text-gray-600">Food was delivered hot and fresh. The packaging was excellent too!</p>
                <p className="mt-1 text-sm font-medium">Jane Smith</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RestaurantPartnerDashboard;