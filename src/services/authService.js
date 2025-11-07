import { mockDataService } from './mockDataService';

const mockUsers = mockDataService.getUsers();

export const authService = {
  login: async (credentials) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const user = mockUsers.find(u => 
      u.email === credentials.email && u.password === credentials.password
    );
    
    if (!user) {
      throw new Error('Invalid email or password');
    }
    
    const { password, ...userWithoutPassword } = user;
    
    localStorage.setItem('token', 'mock-jwt-token');
    localStorage.setItem('user', JSON.stringify(userWithoutPassword));
    
    return userWithoutPassword;
  },

  register: async (userData) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (mockUsers.some(u => u.email === userData.email)) {
      throw new Error('User already exists with this email');
    }
    
    const newUser = {
      id: Date.now(),
      ...userData,
      orders: 0,
      status: 'active',
      joinedDate: new Date().toISOString().split('T')[0],
      image: `https://i.pravatar.cc/150?img=${mockUsers.length + 1}`
    };
    
    // Update mock data
    const data = mockDataService.getData();
    data.users.push(newUser);
    mockDataService.saveData(data);
    
    const { password, ...userWithoutPassword } = newUser;
    
    localStorage.setItem('token', 'mock-jwt-token');
    localStorage.setItem('user', JSON.stringify(userWithoutPassword));
    
    return userWithoutPassword;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  }
};