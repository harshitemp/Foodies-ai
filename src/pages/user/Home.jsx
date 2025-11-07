import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLocation } from '../../context/LocationContext'
import { restaurantService } from '../../services/restaurantService'
import RestaurantCard from '../../components/user/cards/RestaurantCard'
import HorizontalRestaurantCard from '../../components/user/cards/HorizontalRestaurantCard'
import CategoryCard from '../../components/user/cards/CategoryCard'  
import Loader from '../../components/common/Loader'

const heroImages = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1600&q=80",
    title: "Delicious Pizza",
    subtitle: "Order fresh pizza from the best restaurants"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1600&q=80",
    title: "Tasty Burgers",
    subtitle: "Enjoy the most delicious burgers in town"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1600&q=80",
    title: "Fresh Sushi",
    subtitle: "Premium quality sushi from Japan"
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1600&q=80",
    title: "Asian Cuisine",
    subtitle: "Discover authentic Asian flavors"
  }
]

// Hardcoded cities for best places section
const cities = [
  { name: 'Hyderabad', value: 'hyderabad' },
  { name: 'Kolkata', value: 'kolkata' },
  { name: 'Chennai', value: 'chennai' },
  { name: 'Delhi', value: 'delhi' },
  { name: 'Mumbai', value: 'mumbai' },
  { name: 'Bangalore', value: 'bangalore' },
  { name: 'Pune', value: 'pune' },
  { name: 'Jaipur', value: 'jaipur' }
]

// Hardcoded cuisines for best cuisines section
const cuisines = [
  { name: 'Indian', value: 'indian', icon: '🍛' },
  { name: 'Chinese', value: 'chinese', icon: '🥡' },
  { name: 'South Indian', value: 'south indian', icon: '🥘' },
  { name: 'Korean', value: 'korean', icon: '🍜' },
  { name: 'North Indian', value: 'north indian', icon: '🍲' },
  { name: 'Seafood', value: 'seafood', icon: '🦐' },
  { name: 'Bengali', value: 'bengali', icon: '🍛' },
  { name: 'Punjabi', value: 'punjabi', icon: '🥙' }
]

const Home = () => {
  const [restaurants, setRestaurants] = useState([])
  const [offers, setOffers] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0)
  const { currentLocation } = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      try {
        const [restaurantsData, offersData, categoriesData] = await Promise.all([
          restaurantService.getRestaurants(),
          restaurantService.getOffers(),
          restaurantService.getCategories()
        ])
        
        setRestaurants(restaurantsData)
        setOffers(offersData)
        setCategories(categoriesData)
      } catch (error) {
        console.error('Failed to fetch data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [currentLocation])

  // Auto-rotate hero carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroIndex((prevIndex) => 
        prevIndex === heroImages.length - 1 ? 0 : prevIndex + 1
      )
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/restaurants?search=${encodeURIComponent(searchQuery)}`)
    }
  }

  const goToSlide = (index) => {
    setCurrentHeroIndex(index)
  }

  // Navigate to restaurants with category filter
  const handleCategoryClick = (categoryName) => {
    navigate(`/restaurants?category=${encodeURIComponent(categoryName)}`)
  }

  // Navigate to restaurants with cuisine filter
  const handleCuisineClick = (cuisineName) => {
    navigate(`/restaurants?cuisine=${encodeURIComponent(cuisineName)}`)
  }

  // Navigate to restaurants with city filter
  const handleCityClick = (cityName) => {
    navigate(`/restaurants?location=${encodeURIComponent(cityName)}`)
  }

  // Navigate to all restaurants
  const handleViewAllRestaurants = () => {
    navigate('/restaurants')
  }

  // Navigate to all categories
  const handleViewAllCategories = () => {
    navigate('/restaurants?view=categories')
  }

  // Filter promoted restaurants for top chains
  const topChains = restaurants.filter(r => r.isPromoted).slice(0, 8)

  if (loading) {
    return <Loader />
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Carousel Section */}
      <div className="relative h-64 md:h-80 lg:h-96 overflow-hidden">
        {heroImages.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentHeroIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-40"></div>
            <div className="absolute inset-0 flex items-center justify-center text-center p-4">
              <div className="text-white max-w-md">
                <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-4">
                  {slide.title}
                </h1>
                <p className="text-base md:text-lg mb-6 opacity-90">
                  {slide.subtitle}
                </p>
                <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2 max-w-sm mx-auto">
                  <input
                    type="text"
                    placeholder="Search for restaurants or food..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 px-4 py-2 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white"
                  />
                  <button
                    type="submit"
                    className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition-colors font-medium"
                  >
                    Search
                  </button>
                </form>
              </div>
            </div>
          </div>
        ))}
        
        {/* Carousel Indicators */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentHeroIndex ? 'bg-white' : 'bg-white bg-opacity-50'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="container mx-auto py-6 px-4">
        {/* What's on your mind? - Horizontal Categories */}
        <section className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-900">What's on your mind?</h2>
            <button 
              onClick={handleViewAllCategories}
              className="text-orange-500 text-sm font-semibold hover:text-orange-600"
            >
              View all →
            </button>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {categories.slice(0, 8).map(category => (
              <div 
                key={category.id} 
                onClick={() => handleCategoryClick(category.name)}
                className="cursor-pointer"
              >
                <CategoryCard category={category} />
              </div>
            ))}
          </div>
        </section>

        {/* Top Restaurant Chains - Horizontal Scroll */}
        {currentLocation && (
          <section className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Top restaurant chains in {currentLocation.name}
              </h3>
              <button 
                onClick={handleViewAllRestaurants}
                className="text-orange-500 text-sm font-semibold hover:text-orange-600"
              >
                View all →
              </button>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
              {topChains.map(restaurant => (
                <div 
                  key={restaurant.id} 
                  onClick={() => navigate(`/restaurant/${restaurant.id}`)}
                  className="cursor-pointer"
                >
                  <HorizontalRestaurantCard restaurant={restaurant} />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Quick Filters */}
        <div className="flex gap-4 overflow-x-auto pb-4 mb-6 scrollbar-hide">
          <button 
            onClick={handleViewAllRestaurants}
            className="px-4 py-2 bg-orange-500 text-white rounded-full text-sm font-medium hover:bg-orange-600 transition-colors"
          >
            All
          </button>
          <button 
            onClick={() => navigate('/restaurants?sort=cost')}
            className="px-4 py-2 border border-gray-300 rounded-full text-sm hover:bg-gray-50 transition-colors"
          >
            Cost for 2
          </button>
          <button 
            onClick={() => navigate('/restaurants?sort=rating')}
            className="px-4 py-2 border border-gray-300 rounded-full text-sm hover:bg-gray-50 transition-colors"
          >
            Sort by
          </button>
          <button 
            onClick={() => navigate('/restaurants?diet=veg')}
            className="px-4 py-2 border border-gray-300 rounded-full text-sm hover:bg-gray-50 transition-colors"
          >
            Veg Only
          </button>
          <button 
            onClick={() => navigate('/restaurants?sort=delivery')}
            className="px-4 py-2 border border-gray-300 rounded-full text-sm hover:bg-gray-50 transition-colors"
          >
            Delivery Time
          </button>
        </div>

        {/* Restaurants with delivery in location */}
        {currentLocation && (
          <div className="mb-6 text-center text-sm text-gray-600">
            Restaurants with food delivery in {currentLocation.name}
          </div>
        )}

        {/* Restaurant Listings - Vertical Grid */}
        <section className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900">Restaurants near you</h2>
            <button 
              onClick={handleViewAllRestaurants}
              className="text-orange-500 text-sm font-semibold hover:text-orange-600"
            >
              View all →
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {restaurants.slice(0, 8).map(restaurant => (
              <div 
                key={restaurant.id} 
                onClick={() => navigate(`/restaurant/${restaurant.id}`)}
                className="cursor-pointer"
              >
                <RestaurantCard restaurant={restaurant} />
              </div>
            ))}
          </div>
        </section>

        {/* Best Places to Eat @ Cities - Horizontal */}
        <section className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Best places to eat @ cities</h3>
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {cities.map(city => (
              <button
                key={city.value}
                onClick={() => handleCityClick(city.value)}
                className="px-6 py-3 bg-white border border-gray-300 rounded-full text-sm font-medium hover:bg-gray-50 transition-colors whitespace-nowrap hover:border-orange-500 hover:text-orange-600"
              >
                {city.name}
              </button>
            ))}
          </div>
        </section>

        {/* Best Cuisines Near Me - Horizontal */}
        <section className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Best cuisines near me</h3>
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {cuisines.map((cuisine, index) => (
              <button
                key={index}
                onClick={() => handleCuisineClick(cuisine.value)}
                className="px-6 py-3 bg-white border border-gray-300 rounded-full text-sm font-medium hover:bg-gray-50 transition-colors whitespace-nowrap flex items-center gap-2 hover:border-orange-500 hover:text-orange-600"
              >
                <span>{cuisine.icon}</span>
                {cuisine.name} near me
              </button>
            ))}
          </div>
        </section>

        {/* Explore Cards */}
        <section className="mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <button 
              onClick={handleViewAllRestaurants}
              className="p-6 bg-white border border-gray-300 rounded-lg text-left hover:bg-gray-50 transition-colors hover:border-orange-500 hover:shadow-md"
            >
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Explore restaurants near me</h4>
              <p className="text-gray-600">Discover great spots from 1,000+ restaurants</p>
            </button>
            <button 
              onClick={() => navigate('/restaurants?sort=rating')}
              className="p-6 bg-white border border-gray-300 rounded-lg text-left hover:bg-gray-50 transition-colors hover:border-orange-500 hover:shadow-md"
            >
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Explore rated restaurants</h4>
              <p className="text-gray-600">Find the best rated spots near you</p>
            </button>
          </div>
        </section>


      </div>
    </div>
  )
}

export default Home