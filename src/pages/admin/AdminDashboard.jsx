import React, { useState, useEffect } from 'react';

const AdminDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('today');

  useEffect(() => {
    // Simulate API call to fetch dashboard data
    const fetchDashboardData = async () => {
      try {
        const mockData = {
          overview: {
            totalRevenue: 2456875,
            totalOrders: 12456,
            activeUsers: 1234,
            activeRestaurants: 42,
            deliverySuccessRate: 92,
            avgOrderValue: 197
          },
          todayStats: {
            revenue: 85600,
            orders: 432,
            newUsers: 28,
            completedDeliveries: 398,
            pendingDeliveries: 34,
            cancelledOrders: 12
          },
          userAnalytics: {
            totalUsers: 1234,
            activeToday: 567,
            newThisWeek: 89,
            returningUsers: 478
          },
          restaurantAnalytics: {
            totalRestaurants: 156,
            activeToday: 42,
            newThisWeek: 8,
            topPerforming: [
              { name: "Spice Garden", orders: 1245, rating: 4.5 },
              { name: "Pizza Paradise", orders: 1120, rating: 4.7 },
              { name: "Burger Hub", orders: 876, rating: 4.2 }
            ]
          },
          orderAnalytics: {
            statusDistribution: {
              delivered: 65,
              preparing: 15,
              on_the_way: 12,
              pending: 8
            },
            timeDistribution: {
              morning: 120,
              afternoon: 187,
              evening: 125
            }
          },
          revenueTrend: [
            { day: 'Mon', revenue: 120000 },
            { day: 'Tue', revenue: 145000 },
            { day: 'Wed', revenue: 132000 },
            { day: 'Thu', revenue: 156000 },
            { day: 'Fri', revenue: 189000 },
            { day: 'Sat', revenue: 210000 },
            { day: 'Sun', revenue: 195000 }
          ],
          recentActivities: [
            { type: 'order', message: 'New order #ORD-0125 from Spice Garden', time: '2 min ago' },
            { type: 'user', message: 'New user Rahul Sharma registered', time: '15 min ago' },
            { type: 'restaurant', message: 'Burger Hub updated their menu', time: '1 hour ago' },
            { type: 'payment', message: 'Payment of ₹1,250 processed successfully', time: '2 hours ago' },
            { type: 'review', message: 'New 5-star review for Pizza Paradise', time: '3 hours ago' }
          ]
        };
        
        setDashboardData(mockData);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [timeRange]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-gray-600">
        <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p>Loading dashboard data...</p>
      </div>
    );
  }

  const { overview, todayStats, userAnalytics, restaurantAnalytics, orderAnalytics, revenueTrend, recentActivities } = dashboardData;

  const StatCard = ({ title, value, icon, color, change, subtitle }) => (
    <div className={`flex justify-between items-center p-5 rounded-2xl shadow-md text-white bg-${color}-500`}>
      <div>
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-2xl font-bold">{value}</p>
        {subtitle && <p className="text-sm text-gray-200">{subtitle}</p>}
        {change && (
          <span className={`text-sm font-medium ${change > 0 ? 'text-green-200' : 'text-red-200'}`}>
            {change > 0 ? '↑' : '↓'} {Math.abs(change)}%
          </span>
        )}
      </div>
      <div>
        <i className={icon}></i>
      </div>
    </div>
  );

  const SimpleBarChart = ({ data, title, color }) => {
    const maxValue = Math.max(...data.map(item => item.revenue || item.value));
    return (
      <div className="bg-white p-4 rounded-xl shadow-md">
        <h4 className="font-semibold mb-3">{title}</h4>
        <div className="space-y-2">
          {data.map((item, index) => (
            <div key={index}>
              <div className="text-sm text-gray-600">{item.day || item.label}</div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className={`h-3 rounded-full bg-${color}-500`}
                  style={{ width: `${((item.revenue || item.value) / maxValue) * 100}%` }}
                ></div>
              </div>
              <div className="text-xs text-gray-500">₹{(item.revenue || item.value).toLocaleString()}</div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const DonutChart = ({ data, title }) => {
    const total = Object.values(data).reduce((sum, value) => sum + value, 0);
    return (
      <div className="bg-white p-4 rounded-xl shadow-md">
        <h4 className="font-semibold mb-3">{title}</h4>
        <div className="flex gap-4">
          <div className="w-32 h-32 relative rounded-full border-8 border-orange-500 flex items-center justify-center">
            <span className="text-sm font-bold">{total}</span>
          </div>
          <div className="space-y-2">
            {Object.entries(data).map(([key, value]) => (
              <div key={key} className="flex items-center gap-2 text-sm">
                <span className="w-3 h-3 rounded-full bg-orange-500"></span>
                <span>{key.replace('_', ' ').toUpperCase()} ({value})</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="p-6 space-y-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
          <p className="text-gray-600">Comprehensive overview of your food delivery platform</p>
        </div>
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 bg-white shadow-sm focus:ring-2 focus:ring-orange-500"
        >
          <option value="today">Today</option>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
        </select>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Revenue" value={`₹${overview.totalRevenue.toLocaleString()}`} icon="icon-revenue" color="orange" change={8.3} />
        <StatCard title="Total Orders" value={overview.totalOrders.toLocaleString()} icon="icon-orders" color="blue" change={12.5} />
        <StatCard title="Active Users" value={userAnalytics.totalUsers.toLocaleString()} icon="icon-users" color="purple" change={15.7} />
        <StatCard title="Active Restaurants" value={restaurantAnalytics.totalRestaurants} icon="icon-restaurant" color="green" change={5.2} />
      </div>

      {/* Today's Performance */}
      <div>
        <h2 className="text-xl font-bold mb-4">Today's Performance</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {Object.entries(todayStats).map(([key, value]) => (
            <div key={key} className="bg-white p-4 rounded-lg shadow-md text-center">
              <span className="block text-lg font-bold text-gray-800">{value}</span>
              <span className="text-sm text-gray-500">{key.replace(/([A-Z])/g, ' $1')}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Column - Revenue Trend */}
        <div className="lg:col-span-2">
          <SimpleBarChart data={revenueTrend} title="Revenue Trend (Last 7 Days)" color="orange" />
        </div>

        {/* Side Column */}
        <div className="space-y-6">
          <div className="bg-white p-4 rounded-xl shadow-md">
            <h4 className="font-semibold mb-3">Top Performing Restaurants</h4>
            <div className="space-y-3">
              {restaurantAnalytics.topPerforming.map((r, i) => (
                <div key={i} className="flex justify-between items-center border-b last:border-none pb-2">
                  <div>
                    <span className="font-medium">{r.name}</span>
                    <span className="ml-2 text-yellow-500">⭐ {r.rating}</span>
                  </div>
                  <span className="text-sm text-gray-600">{r.orders} orders</span>
                </div>
              ))}
            </div>
          </div>

          <DonutChart data={orderAnalytics.statusDistribution} title="Order Status Distribution" />
        </div>
      </div>

      {/* Recent Activities */}
      <div>
        <h2 className="text-xl font-bold mb-4">Recent Activities</h2>
        <div className="space-y-4">
          {recentActivities.map((a, i) => (
            <div key={i} className="flex items-center gap-3 bg-white p-4 rounded-lg shadow">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-orange-100 text-orange-600">
                <i className={`icon-${a.type}`}></i>
              </div>
              <div>
                <p className="text-gray-800">{a.message}</p>
                <span className="text-xs text-gray-500">{a.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
