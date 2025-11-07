import React from 'react';
import './AnalyticsDashboard.css';

const AnalyticsDashboard = ({ data }) => {
  // Provide default data if none is passed
  const dashboardData = data || {
    totalOrders: 0,
    totalRevenue: 0,
    activeRestaurants: 0,
    totalUsers: 0,
    orderStats: {
      delivered: 0,
      preparing: 0,
      on_the_way: 0,
      pending: 0
    },
    topRestaurants: [],
    recentOrders: []
  };

  const {
    totalOrders,
    totalRevenue,
    activeRestaurants,
    totalUsers,
    orderStats,
    topRestaurants
  } = dashboardData;

  const StatCard = ({ title, value, icon, color, change }) => {
    return (
      <div className={`stat-card ${color}`}>
        <div className="stat-info">
          <h3>{title}</h3>
          <p className="stat-value">{value}</p>
          {change && (
            <span className={`stat-change ${change > 0 ? 'positive' : 'negative'}`}>
              {change > 0 ? '↑' : '↓'} {Math.abs(change)}%
            </span>
          )}
        </div>
        <div className="stat-icon">
          <i className={icon}></i>
        </div>
      </div>
    );
  };

  const SimpleChart = ({ data, title, type = 'bar' }) => {
    if (!data || data.length === 0) {
      return (
        <div className="analytics-chart">
          <h4>{title}</h4>
          <div className="chart-empty">
            <p>No data available</p>
          </div>
        </div>
      );
    }
    
    const maxValue = Math.max(...data.map(item => item.value));
    
    return (
      <div className="analytics-chart">
        <h4>{title}</h4>
        <div className="chart-container">
          {data.map((item, index) => (
            <div key={index} className="chart-item">
              <div className="chart-label">{item.label}</div>
              <div className="chart-bar-container">
                <div 
                  className="chart-bar" 
                  style={{ 
                    height: type === 'bar' ? `${(item.value / maxValue) * 100}%` : '0',
                    width: type === 'line' ? `${(item.value / maxValue) * 100}%` : '100%'
                  }}
                ></div>
              </div>
              <div className="chart-value">{item.value}</div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const orderStatsData = [
    { label: 'Delivered', value: orderStats.delivered },
    { label: 'Preparing', value: orderStats.preparing },
    { label: 'On the Way', value: orderStats.on_the_way },
    { label: 'Pending', value: orderStats.pending }
  ];

  const topRestaurantsData = topRestaurants.map(restaurant => ({
    label: restaurant.name,
    value: restaurant.orders
  }));

  return (
    <div className="analytics-dashboard">
      <div className="dashboard-header">
        <h1>Analytics Dashboard</h1>
        <p>Comprehensive overview of platform performance</p>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Total Orders"
          value={totalOrders.toLocaleString()}
          icon="icon-orders"
          color="blue"
          change={12.5}
        />
        <StatCard
          title="Total Revenue"
          value={`₹${totalRevenue.toLocaleString()}`}
          icon="icon-revenue"
          color="green"
          change={8.3}
        />
        <StatCard
          title="Active Restaurants"
          value={activeRestaurants}
          icon="icon-restaurant"
          color="orange"
          change={5.2}
        />
        <StatCard
          title="Total Users"
          value={totalUsers.toLocaleString()}
          icon="icon-users"
          color="purple"
          change={15.7}
        />
      </div>

      <div className="charts-section">
        <SimpleChart 
          data={orderStatsData} 
          title="Order Status Distribution" 
          type="bar"
        />
        <SimpleChart 
          data={topRestaurantsData} 
          title="Top Restaurants by Orders" 
          type="bar"
        />
      </div>

      <div className="recent-activity">
        <h3>Recent Activity</h3>
        <div className="activity-list">
          <div className="activity-item">
            <div className="activity-icon">
              <i className="icon-order"></i>
            </div>
            <div className="activity-content">
              <p>New order <strong>#ORD-0125</strong> placed from Spice Garden</p>
              <span className="activity-time">2 minutes ago</span>
            </div>
          </div>
          <div className="activity-item">
            <div className="activity-icon">
              <i className="icon-user"></i>
            </div>
            <div className="activity-content">
              <p>New user <strong>Rahul Sharma</strong> registered</p>
              <span className="activity-time">15 minutes ago</span>
            </div>
          </div>
          <div className="activity-item">
            <div className="activity-icon">
              <i className="icon-restaurant"></i>
            </div>
            <div className="activity-content">
              <p>Restaurant <strong>Burger Hub</strong> updated their menu</p>
              <span className="activity-time">1 hour ago</span>
            </div>
          </div>
          <div className="activity-item">
            <div className="activity-icon">
              <i className="icon-payment"></i>
            </div>
            <div className="activity-content">
              <p>Payment of <strong>₹1,250</strong> processed successfully</p>
              <span className="activity-time">2 hours ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;