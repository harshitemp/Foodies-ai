import { mockDataService } from './mockDataService';

const mockRestaurants = mockDataService.getRestaurants();

export const restaurantService = {
  getRestaurants: async (filters = {}) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    let filtered = [...mockRestaurants];
    
    if (filters.cuisine) {
      filtered = filtered.filter(r => 
        r.cuisine.some(c => c.toLowerCase().includes(filters.cuisine.toLowerCase()))
      );
    }
    
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      filtered = filtered.filter(r => 
        r.name.toLowerCase().includes(searchTerm) ||
        r.cuisine.some(c => c.toLowerCase().includes(searchTerm))
      );
    }
    
    if (filters.minRating) {
      filtered = filtered.filter(r => r.rating >= parseFloat(filters.minRating));
    }
    
    return filtered;
  },

  getRestaurantById: async (id) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const restaurant = mockRestaurants.find(r => r.id === parseInt(id));
    if (!restaurant) {
      throw new Error('Restaurant not found');
    }
    return restaurant;
  },

  getMenuByRestaurantId: async (id) => {
    await new Promise(resolve => setTimeout(resolve, 600));
    const items = mockDataService.getMenu(parseInt(id));
    
    const categories = {};
    items.forEach(item => {
      if (!categories[item.category]) {
        categories[item.category] = [];
      }
      categories[item.category].push(item);
    });
    
    return Object.keys(categories).map(categoryName => ({
      id: categoryName.toLowerCase().replace(/\s+/g, '-'),
      name: categoryName,
      items: categories[categoryName]
    }));
  },

  getOffers: async () => {
    await new Promise(resolve => setTimeout(resolve, 800));
    return [
      {
        id: 1,
        title: "50% OFF up to ₹100",
        description: "On orders above ₹199",
        code: "FOOD50",
        image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200"
      },
      {
        id: 2,
        title: "Free Delivery",
        description: "On orders above ₹299",
        code: "FREEDEL",
        image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200"
      }
    ];
  },

  getCategories: async () => {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const cuisines = [...new Set(mockRestaurants.flatMap(r => r.cuisine))];
    
    const cuisineImages = {
      Indian: "https://images.unsplash.com/photo-1604908177520-7c1d19f32f2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=100",
      "North Indian": "https://images.unsplash.com/photo-1604908177520-7c1d19f32f2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=100",
      American: "https://images.unsplash.com/photo-1550547660-d9450f859349?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=100",
      "Fast Food": "https://images.unsplash.com/photo-1550547660-d9450f859349?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=100",
      Italian: "https://images.unsplash.com/photo-1601924582975-73c90d17d7eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=100",
      Pizza: "https://images.unsplash.com/photo-1601924582975-73c90d17d7eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=100",
      Japanese: "https://images.unsplash.com/photo-1562967916-eb82221dfb7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=100",
      Sushi: "https://images.unsplash.com/photo-1562967916-eb82221dfb7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=100",
      Mexican: "https://images.unsplash.com/photo-1617196037177-57bdb04608ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=100",
      "Tex-Mex": "https://images.unsplash.com/photo-1617196037177-57bdb04608ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=100",
      Chinese: "https://images.unsplash.com/photo-1571091718767-18c7b1f3d45e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=100",
      Thai: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=100",
      Mediterranean: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=100",
      French: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=100",
      Vietnamese: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=100",
      default: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=100"
    };
    
    return cuisines.map((cuisine, index) => ({
      id: index + 1,
      name: cuisine,
      image: cuisineImages[cuisine] || cuisineImages.default
    }));
  }
};
