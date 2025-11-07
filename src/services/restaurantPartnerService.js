// src/services/partnerService.js
import { mockDataService } from './mockDataService';

// Store registered partners in localStorage for persistence
const STORAGE_KEY = 'foodApp_partners';

const getStoredPartners = () => {
  try {
    const partners = localStorage.getItem(STORAGE_KEY);
    return partners ? JSON.parse(partners) : [];
  } catch (error) {
    console.error('Error reading partners from localStorage:', error);
    return [];
  }
};

const savePartners = (partners) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(partners));
  } catch (error) {
    console.error('Error saving partners to localStorage:', error);
  }
};

export const partnerService = {
  // Authentication
  login: async (credentials) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const partners = getStoredPartners();
        const data = mockDataService.getData();

        // First check registered partners (localStorage)
        let partner = partners.find(
          p => p.email === credentials.email && p.password === credentials.password
        );

        // If not found, check mock restaurants (seeded data)
        if (!partner) {
          const restaurant = data.restaurants.find(
            r => r.email === credentials.email && r.password === credentials.password
          );
          if (restaurant) {
            partner = restaurant;
          }
        }

        if (partner) {
          const { password, ...partnerWithoutPassword } = partner;
          resolve({
            success: true,
            data: {
              token: `mock-jwt-token-${partner.id}`,
              partner: partnerWithoutPassword
            }
          });
        } else {
          reject({
            success: false,
            message: "Invalid email or password"
          });
        }
      }, 1000);
    });
  },

  // Register a new partner and add to both partners storage and mockDataService restaurants
  register: async (data) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const partners = getStoredPartners();
          const mockData = mockDataService.getData();

          // Normalize email check
          const emailLower = (data.email || '').toLowerCase();
          if (partners.some(p => p.email.toLowerCase() === emailLower) ||
              mockData.restaurants.some(r => r.email.toLowerCase() === emailLower)) {
            reject({
              success: false,
              message: "Email already registered"
            });
            return;
          }

          // determine next numeric id (avoid Date.now collisions and keep small ints)
          const maxId = mockData.restaurants.reduce((max, r) => Math.max(max, Number(r.id || 0)), 0);
          const nextId = maxId + 1 || Date.now();

          // Create new partner restaurant object matching mock restaurants schema
          const newRestaurant = {
            id: nextId,
            name: data.restaurantName || `Restaurant ${nextId}`,
            owner: data.ownerName || 'Owner',
            ownerName: data.ownerName || data.owner || '',
            email: data.email,
            password: data.password,
            phone: data.phone || '',
            address: data.address ? `${data.address}, ${data.city || ''}, ${data.pincode || ''}` : (data.address || ''),
            cuisine: data.cuisineType ? [data.cuisineType] : ['General'],
            rating: 0,
            totalOrders: 0,
            status: 'pending', // pending by default
            description: data.description || '',
            isOpen: false,
            joinedDate: new Date().toISOString().split('T')[0],
            image: `https://source.unsplash.com/300x200/?restaurant,food&sig=${nextId}`
          };

          // Save to local partners list (for login etc.)
          partners.push({
            ...newRestaurant,
            // keep password in stored partners so login works
            password: newRestaurant.password
          });
          savePartners(partners);

          // Also add to mockData restaurants and save
          mockData.restaurants.push(newRestaurant);
          mockDataService.saveData(mockData);

          const { password, ...partnerWithoutPassword } = newRestaurant;

          resolve({
            success: true,
            data: {
              token: `mock-jwt-token-${newRestaurant.id}`,
              partner: partnerWithoutPassword
            }
          });
        } catch (error) {
          console.error('Partner registration error:', error);
          reject({
            success: false,
            message: "Registration failed: " + (error.message || error)
          });
        }
      }, 1500);
    });
  },

  // Restaurant Profile
  getProfile: async (partnerId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const data = mockDataService.getData();
        const restaurant = data.restaurants.find(r => Number(r.id) === Number(partnerId));

        if (restaurant) {
          resolve({
            success: true,
            data: restaurant
          });
        } else {
          resolve({
            success: false,
            message: "Restaurant not found"
          });
        }
      }, 500);
    });
  },

  updateProfile: async (partnerId, updates) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const data = mockDataService.getData();
        const restaurantIndex = data.restaurants.findIndex(r => Number(r.id) === Number(partnerId));

        if (restaurantIndex !== -1) {
          data.restaurants[restaurantIndex] = { ...data.restaurants[restaurantIndex], ...updates };
          mockDataService.saveData(data);
          resolve({
            success: true,
            data: data.restaurants[restaurantIndex]
          });
        } else {
          resolve({
            success: false,
            message: "Restaurant not found"
          });
        }
      }, 800);
    });
  },

  // Orders for partner's restaurant
  getOrders: async (partnerId, status = "all") => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const data = mockDataService.getData();
        const filteredOrders = data.orders.filter(order =>
          Number(order.restaurantId) === Number(partnerId) && (status === "all" || order.status === status)
        );

        resolve({
          success: true,
          data: filteredOrders.sort((a, b) => new Date(b.date) - new Date(a.date))
        });
      }, 500);
    });
  },

  updateOrderStatus: async (orderId, status) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const data = mockDataService.getData();
        const order = data.orders.find(o => o.id === orderId);

        if (order) {
          order.status = status;
          mockDataService.saveData(data);

          resolve({
            success: true,
            data: order
          });
        } else {
          resolve({
            success: false,
            message: "Order not found"
          });
        }
      }, 400);
    });
  },

  // Analytics for partner
  getAnalytics: async (partnerId, period = "week") => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const data = mockDataService.getData();
        const restaurantOrders = data.orders.filter(order => Number(order.restaurantId) === Number(partnerId));

        // Mock analytics data based on actual orders
        const revenue = [1200, 1900, 1500, 2100, 1800, 2500, 2200];
        const orders = [45, 52, 38, 60, 48, 55, 62];

        resolve({
          success: true,
          data: {
            revenue,
            orders,
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            totalRevenue: restaurantOrders.reduce((sum, order) => sum + order.amount, 0),
            totalOrders: restaurantOrders.length,
            avgOrderValue: restaurantOrders.length > 0 ?
              restaurantOrders.reduce((sum, order) => sum + order.amount, 0) / restaurantOrders.length : 0
          }
        });
      }, 700);
    });
  }
};
