// src/components/partner/layout/PartnerNavbar.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { usePartnerAuth } from '../../../hooks/usePartnerAuth';
import './PartnerNavbar.css';

const PartnerNavbar = ({ onClose }) => {
  const location = useLocation();
  const { partner, logout } = usePartnerAuth();
  
  const navigation = [
    { name: 'Dashboard', href: '/partner/dashboard', icon: 'dashboard' },
    { name: 'Menu Management', href: '/partner/menu', icon: 'restaurant' },
    { name: 'Orders', href: '/partner/dashboard', icon: 'receipt' },
    { name: 'Analytics', href: '/partner/analytics', icon: 'analytics' },
    { name: 'Reviews', href: '/partner/reviews', icon: 'reviews' },
    { name: 'Settings', href: '/partner/settings', icon: 'settings' },
  ];

  const handleLogout = () => {
    logout();
    if (onClose) onClose();
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className="partner-navbar flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
      <div className="flex items-center flex-shrink-0 px-4 mb-6">
        <h1 className="text-white text-xl font-bold">Restaurant Partner</h1>
      </div>
      <nav className="mt-5 flex-1 px-2 space-y-1">
        {navigation.map((item) => (
          <Link
            key={item.name}
            to={item.href}
            onClick={onClose}
            className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors ${
              isActive(item.href)
                ? 'bg-orange-500 text-white'
                : 'text-black-500 hover:bg-orange-500'
            }`}
          >
            <span className="mr-3">{item.name}</span>
          </Link>
        ))}
      </nav>
      
      <div className="flex-shrink-0 flex border-t border--700 p-4">
        <div className="flex items-center w-full">
          <div className="ml-3 flex-grow">
            <p className="text-sm font-medium text-white">{partner?.name || 'Restaurant Name'}</p>
            <button 
              onClick={handleLogout}
              className="text-xs font-medium text--200 hover:text-white cursor-pointer"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartnerNavbar;