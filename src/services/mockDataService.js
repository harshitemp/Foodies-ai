// Comprehensive mock data service for FoodExpress
class MockDataService {
  constructor() {
    // Default online images
    this.defaultUserImage = "https://i.pravatar.cc/150?img=1";
    this.defaultRestaurantImage =
      "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200";
    this.defaultFoodImage =
      "https://images.unsplash.com/photo-1604908177520-7c1d19f32f2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200";

    this.initData();
  }

  initData() {
    if (!localStorage.getItem("foodApp_data")) {
      const initialData = this.generateInitialData();
      localStorage.setItem("foodApp_data", JSON.stringify(initialData));
    }
  }

  generateInitialData() {
    // Generate 20 users
    const users = Array.from({ length: 20 }, (_, i) => ({
      id: i + 1,
      name: this.generateUserName(i),
      email: `user${i + 1}@foodexpress.com`,
      password: "password123",
      phone: `+91${9000000000 + i}`,
      address: this.generateAddress(i),
      orders: Math.floor(Math.random() * 15),
      status: Math.random() > 0.1 ? "active" : "inactive",
      joinedDate: new Date(
        Date.now() - Math.random() * 31536000000
      ).toISOString().split("T")[0],
      image: `https://i.pravatar.cc/150?img=${i + 1}` || this.defaultUserImage,
    }));

    // Generate 50 restaurants
    const restaurants = Array.from({ length: 50 }, (_, i) => ({
      id: i + 1,
      name: this.generateRestaurantName(i),
      owner: this.generateOwnerName(i),
      email: `restaurant${i + 1}@foodexpress.com`,
      password: "password123",
      phone: `+91${8000000000 + i}`,
      address: this.generateRestaurantAddress(i),
      cuisine: this.generateCuisine(i),
      rating: (3.5 + Math.random() * 1.5).toFixed(1),
      totalOrders: Math.floor(Math.random() * 1000),
      status: ["active", "pending", "suspended"][
        Math.floor(Math.random() * 3)
      ],
      joinedDate: new Date(
        Date.now() - Math.random() * 63072000000
      ).toISOString().split("T")[0],
      image:
        `https://source.unsplash.com/200x200/?restaurant,${i + 1}` ||
        this.defaultRestaurantImage,
      description: this.generateDescription(i),
      isOpen: Math.random() > 0.2,
      deliveryTime: `${20 + Math.floor(Math.random() * 30)}-${
        30 + Math.floor(Math.random() * 40)
      } min`,
      deliveryPrice: Math.floor(Math.random() * 50),
      costForTwo: Math.floor(300 + Math.random() * 700),
    }));

    // Generate menus
    const menus = {};
    restaurants.forEach((restaurant) => {
      menus[restaurant.id] = this.generateMenuItems(
        restaurant.id,
        restaurant.cuisine[0]
      );
    });

    // Generate 100 orders
    const orders = Array.from({ length: 100 }, (_, i) => {
      const user = users[Math.floor(Math.random() * users.length)];
      const restaurant =
        restaurants[Math.floor(Math.random() * restaurants.length)];
      const menuItems = menus[restaurant.id] || [];
      const items = menuItems
        .slice(0, 2 + Math.floor(Math.random() * 3))
        .map((item) => ({
          id: item.id,
          name: item.name,
          quantity: 1 + Math.floor(Math.random() * 3),
          price: item.price,
          image: item.image || this.defaultFoodImage,
        }));

      const total = items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );

      return {
        id: `ORD-${1000 + i}`,
        customer: user.name,
        customerId: user.id,
        restaurant: restaurant.name,
        restaurantId: restaurant.id,
        status: this.generateOrderStatus(),
        amount: total,
        items: items,
        date: new Date(
          Date.now() - Math.random() * 2592000000
        ).toISOString(),
        deliveryAddress: user.address,
        paymentMethod: ["card", "upi", "cash"][
          Math.floor(Math.random() * 3)
        ],
      };
    });

    return { users, restaurants, menus, orders };
  }

  generateUserName(index) {
    const firstNames = [
      "Aarav",
      "Aditi",
      "Arjun",
      "Diya",
      "Ishaan",
      "Kavya",
      "Rohan",
      "Sneha",
      "Vikram",
      "Priya",
    ];
    const lastNames = [
      "Sharma",
      "Patel",
      "Singh",
      "Kumar",
      "Gupta",
      "Verma",
      "Joshi",
      "Malhotra",
      "Reddy",
      "Mehta",
    ];
    return `${firstNames[index % firstNames.length]} ${
      lastNames[index % lastNames.length]
    }`;
  }

  generateRestaurantName(index) {
    const names = [
      "Spice Garden",
      "Burger Hub",
      "Pizza Paradise",
      "Sushi Express",
      "Taco Fiesta",
      "Curry House",
      "Noodle Bar",
      "Steak Heaven",
      "Seafood Cove",
      "Vegan Delight",
      "Mughal Darbar",
      "Chinese Wok",
      "Italian Bistro",
      "Mexican Grill",
      "Thai Orchid",
      "BBQ Nation",
      "Dosa Plaza",
      "Biriyani Zone",
      "Cafe Coffee",
      "Dessert Palace",
    ];
    const suffixes = ["Express", "Corner", "Point", "Hub", "Place", "Kitchen"];
    return `${names[index % names.length]} ${
      suffixes[Math.floor(index / names.length) % suffixes.length]
    }`;
  }

  generateOwnerName(index) {
    const names = [
      "Rajesh Kumar",
      "Priya Singh",
      "Vikram Malhotra",
      "Akira Tanaka",
      "Maria Garcia",
    ];
    return names[index % names.length];
  }

  generateAddress(index) {
    const areas = [
      "MG Road",
      "Koramangala",
      "Indiranagar",
      "Whitefield",
      "HSR Layout",
    ];
    const cities = ["Bangalore", "Mumbai", "Delhi", "Hyderabad", "Chennai"];
    return `${index + 100} ${areas[index % areas.length]}, ${
      cities[index % cities.length]
    }`;
  }

  generateRestaurantAddress(index) {
    const areas = [
      "Commercial Street",
      "Food Court",
      "Market Area",
      "Main Road",
      "Shopping Complex",
    ];
    const cities = ["Bangalore", "Mumbai", "Delhi", "Hyderabad", "Chennai"];
    return `${200 + index} ${areas[index % areas.length]}, ${
      cities[index % cities.length]
    }`;
  }

  generateCuisine(index) {
    const cuisines = [
      ["Indian", "North Indian"],
      ["American", "Fast Food"],
      ["Italian", "Pizza"],
      ["Japanese", "Sushi"],
      ["Mexican", "Tex-Mex"],
      ["Chinese", "Asian"],
      ["Thai", "Asian"],
      ["Mediterranean"],
      ["French"],
      ["Vietnamese"],
    ];
    return cuisines[index % cuisines.length];
  }

  generateDescription(index) {
    const descriptions = [
      "Authentic flavors with fresh ingredients",
      "Best quality food with quick delivery",
      "Family restaurant with traditional recipes",
      "Modern cuisine with innovative dishes",
      "Healthy options with organic ingredients",
    ];
    return descriptions[index % descriptions.length];
  }

  generateMenuItems(restaurantId, cuisine) {
    const cuisineImages = {
      Indian: ["butter-chicken", "paneer-tikka", "biryani", "naan"],
      American: ["burger", "fries", "chicken-wings"],
      Italian: ["pizza", "pasta", "garlic-bread"],
      Japanese: ["sushi", "ramen", "tempura"],
      Mexican: ["taco", "burrito", "quesadilla"],
      Chinese: ["noodles", "dumplings", "fried-rice"],
      Thai: ["pad-thai", "green-curry", "tom-yum"],
      default: ["food", "dish", "meal"],
    };

    const items = (cuisineImages[cuisine] || cuisineImages.default).map(
      (foodName, i) => ({
        id: restaurantId * 100 + i,
        name: foodName.replace("-", " "),
        price: 200 + Math.floor(Math.random() * 200),
        category: "Main Course",
        description: `Delicious ${foodName.replace("-", " ")} prepared with care`,
        isVegetarian: Math.random() > 0.5,
        isAvailable: Math.random() > 0.1,
        image: `https://source.unsplash.com/200x200/?${foodName}`,
      })
    );

    return items;
  }

  generateOrderStatus() {
    const statuses = [
      "pending",
      "confirmed",
      "preparing",
      "on_the_way",
      "delivered",
    ];
    const weights = [0.1, 0.2, 0.3, 0.2, 0.2]; // Probability weights
    let random = Math.random();
    let weightSum = 0;

    for (let i = 0; i < statuses.length; i++) {
      weightSum += weights[i];
      if (random <= weightSum) return statuses[i];
    }
    return "pending";
  }

  getData() {
    const data = localStorage.getItem("foodApp_data");
    return data ? JSON.parse(data) : this.generateInitialData();
  }

  saveData(data) {
    localStorage.setItem("foodApp_data", JSON.stringify(data));
  }

  getUsers() {
    return this.getData().users;
  }

  getRestaurants() {
    return this.getData().restaurants;
  }

  getOrders() {
    return this.getData().orders;
  }

  getMenu(restaurantId) {
    return this.getData().menus[restaurantId] || [];
  }
}

export const mockDataService = new MockDataService();
