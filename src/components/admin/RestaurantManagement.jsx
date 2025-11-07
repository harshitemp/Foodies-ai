import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import './RestaurantManagement.css';

const RestaurantManagement = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ status: '', search: '' });
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, totalPages: 0 });
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  useEffect(() => {
    fetchRestaurants();
  }, [pagination.page, filters]);

  const fetchRestaurants = async () => {
    try {
      const data = await adminService.getRestaurants(pagination.page, pagination.limit, filters);
      setRestaurants(data.restaurants);
      setPagination(prev => ({ ...prev, total: data.total, totalPages: data.totalPages }));
    } catch (error) {
      console.error('Error fetching restaurants:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await adminService.updateRestaurantStatus(id, newStatus);
      
      // If approving, also update the partner's status in localStorage
      if (newStatus === 'active') {
        const partners = JSON.parse(localStorage.getItem('foodApp_partners') || '[]');
        const updatedPartners = partners.map(partner => 
          partner.id === id ? { ...partner, status: 'active' } : partner
        );
        localStorage.setItem('foodApp_partners', JSON.stringify(updatedPartners));
      }
      
      fetchRestaurants();
    } catch (error) {
      console.error('Error updating restaurant status:', error);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const viewRestaurantDetails = (restaurant) => {
    setSelectedRestaurant(restaurant);
    setShowDetailsModal(true);
  };

  const getStatusBadge = (status) => {
    const statusClasses = {
      active: 'status-active bg-green-100 text-green-800',
      pending: 'status-pending bg-yellow-100 text-yellow-800',
      suspended: 'status-suspended bg-red-100 text-red-800'
    };
    return (
      <span className={`status-badge px-2 py-1 rounded-full text-xs font-medium ${statusClasses[status]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
        {status === 'pending' && ' (Awaiting Approval)'}
      </span>
    );
  };

  const getActionButtons = (restaurant) => {
    if (restaurant.status === 'pending') {
      return (
        <div className="flex gap-2">
          <button
            onClick={() => handleStatusChange(restaurant.id, 'active')}
            className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600"
          >
            Approve
          </button>
          <button
            onClick={() => handleStatusChange(restaurant.id, 'suspended')}
            className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600"
          >
            Reject
          </button>
        </div>
      );
    }
    
    return (
      <select
        value={restaurant.status}
        onChange={(e) => handleStatusChange(restaurant.id, e.target.value)}
        className="border rounded px-2 py-1 text-sm"
      >
        <option value="active">Active</option>
        <option value="pending">Pending</option>
        <option value="suspended">Suspended</option>
      </select>
    );
  };

  if (loading) {
    return (
      <div className="loading-container text-center py-16">
        <div className="loader mb-4"></div>
        <p>Loading restaurants...</p>
      </div>
    );
  }

  return (
    <div className="restaurant-management p-6">
      <div className="page-header mb-6">
        <h1 className="text-2xl font-bold">Restaurant Management</h1>
        <p className="text-gray-600">Manage all restaurants on the platform</p>
        
        {/* Quick Stats */}
        <div className="flex gap-4 mt-4">
          <div className="bg-blue-50 p-3 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">{restaurants.filter(r => r.status === 'active').length}</div>
            <div className="text-sm text-blue-800">Active Restaurants</div>
          </div>
          <div className="bg-yellow-50 p-3 rounded-lg">
            <div className="text-2xl font-bold text-yellow-600">{restaurants.filter(r => r.status === 'pending').length}</div>
            <div className="text-sm text-yellow-800">Pending Approval</div>
          </div>
          <div className="bg-red-50 p-3 rounded-lg">
            <div className="text-2xl font-bold text-red-600">{restaurants.filter(r => r.status === 'suspended').length}</div>
            <div className="text-sm text-red-800">Suspended</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="management-actions flex justify-between mb-4 items-center">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search restaurants..."
            value={filters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
            className="border rounded px-3 py-1"
          />
        </div>
        <div className="flex items-center gap-4">
          <select
            value={filters.status}
            onChange={(e) => handleFilterChange('status', e.target.value)}
            className="border rounded px-3 py-1"
          >
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="pending">Pending Approval</option>
            <option value="suspended">Suspended</option>
          </select>
        </div>
      </div>

      {/* Restaurant Table */}
      <div className="restaurants-table overflow-x-auto bg-white rounded-lg shadow">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Restaurant</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Owner</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cuisine</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rating</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Orders</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {restaurants.map(rest => (
              <tr key={rest.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <img 
                      src={rest.image} 
                      alt={rest.name} 
                      className="w-12 h-12 object-cover rounded"
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=200';
                      }}
                    />
                    <div>
                      <div className="font-semibold text-gray-900 cursor-pointer hover:text-blue-600"
                           onClick={() => viewRestaurantDetails(rest)}>
                        {rest.name}
                      </div>
                      <div className="text-gray-500 text-sm">{rest.address}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{rest.owner}</div>
                  <div className="text-sm text-gray-500">{rest.ownerName}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{rest.email}</div>
                  <div className="text-sm text-gray-500">{rest.phone}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">
                    {Array.isArray(rest.cuisine) ? rest.cuisine.join(', ') : rest.cuisine}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {getStatusBadge(rest.status)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  ⭐ {rest.rating || '0.0'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {rest.totalOrders?.toLocaleString() || '0'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  {getActionButtons(rest)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {restaurants.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500">No restaurants found</p>
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className="pagination flex justify-between items-center mt-4">
        <button
          disabled={pagination.page === 1}
          onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Previous
        </button>
        <span>
          Page {pagination.page} of {pagination.totalPages} ({pagination.total} total)
        </span>
        <button
          disabled={pagination.page === pagination.totalPages}
          onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>

      {/* Restaurant Details Modal */}
      {showDetailsModal && selectedRestaurant && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Restaurant Details</h3>
                <button 
                  onClick={() => setShowDetailsModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-gray-900">Basic Information</h4>
                  <div className="mt-2 space-y-2">
                    <p><strong>Name:</strong> {selectedRestaurant.name}</p>
                    <p><strong>Owner:</strong> {selectedRestaurant.owner}</p>
                    <p><strong>Cuisine:</strong> {Array.isArray(selectedRestaurant.cuisine) ? selectedRestaurant.cuisine.join(', ') : selectedRestaurant.cuisine}</p>
                    <p><strong>Status:</strong> {getStatusBadge(selectedRestaurant.status)}</p>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900">Contact Information</h4>
                  <div className="mt-2 space-y-2">
                    <p><strong>Email:</strong> {selectedRestaurant.email}</p>
                    <p><strong>Phone:</strong> {selectedRestaurant.phone}</p>
                    <p><strong>Address:</strong> {selectedRestaurant.address}</p>
                  </div>
                </div>
                
                <div className="md:col-span-2">
                  <h4 className="font-medium text-gray-900">Business Information</h4>
                  <div className="mt-2 space-y-2">
                    <p><strong>Joined Date:</strong> {selectedRestaurant.joinedDate}</p>
                    <p><strong>Total Orders:</strong> {selectedRestaurant.totalOrders?.toLocaleString() || '0'}</p>
                    <p><strong>Rating:</strong> ⭐ {selectedRestaurant.rating || '0.0'}</p>
                    <p><strong>Description:</strong> {selectedRestaurant.description || 'No description provided'}</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded text-gray-700 hover:bg-gray-50"
                >
                  Close
                </button>
                {selectedRestaurant.status === 'pending' && (
                  <button
                    onClick={() => {
                      handleStatusChange(selectedRestaurant.id, 'active');
                      setShowDetailsModal(false);
                    }}
                    className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                  >
                    Approve Restaurant
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RestaurantManagement;