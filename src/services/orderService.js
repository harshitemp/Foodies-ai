import { mockDataService } from './mockDataService';

export const orderService = {
  placeOrder: async (orderData) => {
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const orders = mockDataService.getOrders();
    const orderId = `ORD-${1000 + orders.length + 1}`;
    
    const order = {
      id: orderId,
      date: new Date().toISOString(),
      status: 'confirmed',
      ...orderData
    };
    
    // Update mock data
    const data = mockDataService.getData();
    data.orders.unshift(order);
    
    // Update user order count
    const user = data.users.find(u => u.id === orderData.customerId);
    if (user) {
      user.orders = (user.orders || 0) + 1;
    }
    
    // Update restaurant order count
    const restaurant = data.restaurants.find(r => r.id === orderData.restaurantId);
    if (restaurant) {
      restaurant.totalOrders = (restaurant.totalOrders || 0) + 1;
    }
    
    mockDataService.saveData(data);
    
    return order;
  },

  cancelOrder: async (orderId) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const data = mockDataService.getData();
    const order = data.orders.find(o => o.id === orderId);
    
    if (order) {
      order.status = 'cancelled';
      mockDataService.saveData(data);
      return order;
    }
    
    throw new Error('Order not found');
  },

  getOrderStatus: async (orderId) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const orders = mockDataService.getOrders();
    const order = orders.find(o => o.id === orderId);
    
    if (!order) {
      throw new Error('Order not found');
    }
    
    return {
      id: orderId,
      status: order.status
    };
  },

  getUserOrders: async (userId) => {
    await new Promise(resolve => setTimeout(resolve, 600));
    
    const orders = mockDataService.getOrders();
    return orders.filter(order => order.customerId === userId)
                 .sort((a, b) => new Date(b.date) - new Date(a.date));
  }
};