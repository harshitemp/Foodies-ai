// src/services/adminService.js
import { mockDataService } from './mockDataService';

export const adminService = {
  // Authentication
  login: (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email === 'admin@foodexpress.com' && password === 'admin123') {
          resolve({
            success: true,
            token: 'mock-admin-token',
            admin: {
              id: 1,
              name: 'Admin User',
              email: 'admin@foodexpress.com',
              role: 'super_admin'
            }
          });
        } else {
          reject({
            success: false,
            message: 'Invalid credentials'
          });
        }
      }, 1000);
    });
  },

  // Dashboard
  getDashboardData: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const data = mockDataService.getData();
        const recentOrders = data.orders.slice(0, 5);

        // Calculate order stats
        const statusCounts = data.orders.reduce((acc, order) => {
          acc[order.status] = (acc[order.status] || 0) + 1;
          return acc;
        }, {});

        const totalOrders = data.orders.length;
        const orderStats = {
          delivered: Math.round((statusCounts.delivered || 0) / (totalOrders || 1) * 100),
          preparing: Math.round((statusCounts.preparing || 0) / (totalOrders || 1) * 100),
          on_the_way: Math.round((statusCounts.on_the_way || 0) / (totalOrders || 1) * 100),
          pending: Math.round((statusCounts.pending || 0) / (totalOrders || 1) * 100)
        };

        // Top restaurants by orders
        const topRestaurants = [...data.restaurants]
          .sort((a, b) => b.totalOrders - a.totalOrders)
          .slice(0, 3)
          .map(r => ({ name: r.name, orders: r.totalOrders }));

        resolve({
          totalOrders: totalOrders,
          totalRevenue: data.orders.reduce((sum, order) => sum + order.amount, 0),
          activeRestaurants: data.restaurants.filter(r => r.status === 'active').length,
          totalUsers: data.users.length,
          recentOrders: recentOrders,
          topRestaurants: topRestaurants,
          orderStats: orderStats
        });
      }, 800);
    });
  },

  // Restaurants - pagination + filters
  getRestaurants: (page = 1, limit = 10, filters = {}) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        let filtered = mockDataService.getRestaurants();

        if (filters.status) {
          filtered = filtered.filter(r => r.status === filters.status);
        }

        if (filters.search) {
          const searchTerm = filters.search.toLowerCase();
          filtered = filtered.filter(r =>
            (r.name || '').toLowerCase().includes(searchTerm) ||
            (r.owner || '').toLowerCase().includes(searchTerm)
          );
        }

        // Ensure stable sort by id
        filtered = filtered.sort((a, b) => Number(a.id) - Number(b.id));

        const startIndex = (page - 1) * limit;
        const paginated = filtered.slice(startIndex, startIndex + limit);

        resolve({
          restaurants: paginated,
          total: filtered.length,
          page,
          totalPages: Math.ceil(filtered.length / limit)
        });
      }, 600);
    });
  },

  updateRestaurantStatus: (id, status) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const data = mockDataService.getData();
        const numericId = Number(id);
        const restaurant = data.restaurants.find(r => Number(r.id) === numericId);
        if (restaurant) {
          restaurant.status = status;
          mockDataService.saveData(data);
        } else {
          console.warn('updateRestaurantStatus: restaurant not found for id', id);
        }
        resolve({ success: true });
      }, 500);
    });
  },

  // Users
  getUsers: (page = 1, limit = 10, filters = {}) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        let filtered = mockDataService.getUsers();

        if (filters.status) {
          filtered = filtered.filter(u => u.status === filters.status);
        }

        if (filters.search) {
          const searchTerm = filters.search.toLowerCase();
          filtered = filtered.filter(u =>
            u.name.toLowerCase().includes(searchTerm) ||
            u.email.toLowerCase().includes(searchTerm)
          );
        }

        const startIndex = (page - 1) * limit;
        const paginated = filtered.slice(startIndex, startIndex + limit);

        resolve({
          users: paginated,
          total: filtered.length,
          page,
          totalPages: Math.ceil(filtered.length / limit)
        });
      }, 600);
    });
  },

  // Orders
  getOrders: (page = 1, limit = 10, filters = {}) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        let filtered = mockDataService.getOrders();

        if (filters.status) {
          filtered = filtered.filter(o => o.status === filters.status);
        }

        if (filters.search) {
          const searchTerm = filters.search.toLowerCase();
          filtered = filtered.filter(o =>
            (o.id || '').toLowerCase().includes(searchTerm) ||
            (o.customer || '').toLowerCase().includes(searchTerm) ||
            (o.restaurant || '').toLowerCase().includes(searchTerm)
          );
        }

        const startIndex = (page - 1) * limit;
        const paginated = filtered.slice(startIndex, startIndex + limit);

        resolve({
          orders: paginated,
          total: filtered.length,
          page,
          totalPages: Math.ceil(filtered.length / limit)
        });
      }, 600);
    });
  },

  updateOrderStatus: (id, status) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const data = mockDataService.getData();
        const order = data.orders.find(o => o.id === id);
        if (order) {
          order.status = status;
          mockDataService.saveData(data);
        }
        resolve({ success: true });
      }, 500);
    });
  }
};
