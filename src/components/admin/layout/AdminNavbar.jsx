import React, { useState } from 'react';
import useAdminAuth from '../../../hooks/useAdminAuth';
import './AdminNavbar.css';

const AdminNavbar = () => {
  const { admin, logout } = useAdminAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="admin-navbar">
      <div className="navbar-header">
        <div className="brand">
          <h2>FoodExpress Admin</h2>
        </div>
        <button className="mobile-toggle" onClick={toggleMobileMenu}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      <div className={`navbar-content ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
        <div className="nav-links">
          <a href="/admin/dashboard" className="nav-link">
            <i className="icon-dashboard"></i>
            Dashboard
          </a>
          <a href="/admin/restaurants" className="nav-link">
            <i className="icon-restaurant"></i>
            Restaurants
          </a>
          <a href="/admin/users" className="nav-link">
            <i className="icon-users"></i>
            Users
          </a>
          <a href="/admin/orders" className="nav-link">
            <i className="icon-orders"></i>
            Orders
          </a>
          <a href="/admin/analytics" className="nav-link">
            <i className="icon-analytics"></i>
            Analytics
          </a>
          <a href="/admin/settings" className="nav-link">
            <i className="icon-settings"></i>
            Settings
          </a>
        </div>

        <div className="nav-user">
          <div className="user-info">
            <span className="user-name">{admin?.name}</span>
            <span className="user-role">{admin?.role}</span>
          </div>
          <button onClick={handleLogout} className="logout-btn">
            <i className="icon-logout"></i>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default AdminNavbar;