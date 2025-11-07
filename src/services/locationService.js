
const mockLocations = [
  {
    id: 1,
    name: "Connaught Place",
    address: "Connaught Place, New Delhi",
    city: "New Delhi",
    state: "Delhi",
    pincode: "110001",
    type: "Commercial"
  },
  {
    id: 2,
    name: "Bandra Kurla Complex",
    address: "Bandra Kurla Complex, Mumbai",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400051",
    type: "Commercial"
  },
  {
    id: 3,
    name: "Electronic City",
    address: "Electronic City, Bengaluru",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "560100",
    type: "Commercial"
  },
  {
    id: 4,
    name: "Hitech City",
    address: "Hitech City, Hyderabad",
    city: "Hyderabad",
    state: "Telangana",
    pincode: "500081",
    type: "Commercial"
  }
]

export const locationService = {
  detectLocation: async () => {
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    const randomLocation = mockLocations[Math.floor(Math.random() * mockLocations.length)]
    
    return {
      ...randomLocation,
      detected: true
    }
  },

  searchLocation: async (query) => {
    await new Promise(resolve => setTimeout(resolve, 800))
    
    const results = mockLocations.filter(location =>
      location.name.toLowerCase().includes(query.toLowerCase()) ||
      location.address.toLowerCase().includes(query.toLowerCase()) ||
      location.city.toLowerCase().includes(query.toLowerCase())
    )
    
    return results
  },

  getCurrentLocation: () => {
    const savedLocation = localStorage.getItem('currentLocation')
    return savedLocation ? JSON.parse(savedLocation) : null
  }
}