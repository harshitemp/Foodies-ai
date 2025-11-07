import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useLocation } from '../../context/LocationContext'
import { restaurantService } from '../../services/restaurantService'
import Loader from '../../components/common/Loader'
import RestaurantCard from '../../components/user/cards/RestaurantCard'
import { FiFilter, FiX, FiSearch, FiStar, FiClock, FiDollarSign, FiMapPin } from 'react-icons/fi'

const Restaurants = () => {
  const [restaurants, setRestaurants] = useState([])
  const [filteredRestaurants, setFilteredRestaurants] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchParams, setSearchParams] = useSearchParams()
  const searchQuery = searchParams.get('search') || ''
  const { currentLocation } = useLocation()
  const [showFilters, setShowFilters] = useState(false)

  // Filter states
  const [filters, setFilters] = useState({
    cuisine: [],
    rating: '',
    deliveryTime: '',
    costForTwo: '',
    offers: false,
    pureVeg: false,
    sortBy: 'relevance'
  })

  // Available cuisines for filter
  const availableCuisines = [...new Set(restaurants.flatMap(r => r.cuisine))]

  useEffect(() => {
    const fetchRestaurants = async () => {
      setLoading(true)
      try {
        const data = await restaurantService.getRestaurants()
        setRestaurants(data)
        setFilteredRestaurants(data)
      } catch (error) {
        console.error('Failed to fetch restaurants:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchRestaurants()
  }, [currentLocation])

  useEffect(() => {
    let results = restaurants

    // Search filter
    if (searchQuery) {
      results = results.filter(restaurant =>
        restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        restaurant.cuisine.some(c => c.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    }

    // Cuisine filter
    if (filters.cuisine.length > 0) {
      results = results.filter(restaurant =>
        filters.cuisine.some(cuisine => restaurant.cuisine.includes(cuisine))
      )
    }

    // Rating filter
    if (filters.rating) {
      const minRating = parseFloat(filters.rating)
      results = results.filter(restaurant => restaurant.rating >= minRating)
    }

    // Delivery time filter
    if (filters.deliveryTime) {
      const maxTime = parseInt(filters.deliveryTime)
      const deliveryTimeNum = parseInt(restaurant.deliveryTime)
      results = results.filter(restaurant => deliveryTimeNum <= maxTime)
    }

    // Cost filter
    if (filters.costForTwo) {
      const maxCost = parseInt(filters.costForTwo)
      results = results.filter(restaurant => restaurant.costForTwo <= maxCost)
    }

    // Offers filter
    if (filters.offers) {
      results = results.filter(restaurant => restaurant.offer)
    }

    // Pure veg filter
    if (filters.pureVeg) {
      results = results.filter(restaurant => restaurant.isPureVeg)
    }

    // Sorting
    switch (filters.sortBy) {
      case 'rating':
        results.sort((a, b) => b.rating - a.rating)
        break
      case 'deliveryTime':
        results.sort((a, b) => {
          const timeA = parseInt(a.deliveryTime)
          const timeB = parseInt(b.deliveryTime)
          return timeA - timeB
        })
        break
      case 'costLowToHigh':
        results.sort((a, b) => a.costForTwo - b.costForTwo)
        break
      case 'costHighToLow':
        results.sort((a, b) => b.costForTwo - a.costForTwo)
        break
      default:
        // relevance - keep original order
        break
    }

    setFilteredRestaurants(results)
  }, [searchQuery, restaurants, filters])

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => {
      if (filterType === 'cuisine') {
        const updatedCuisines = prev.cuisine.includes(value)
          ? prev.cuisine.filter(c => c !== value)
          : [...prev.cuisine, value]
        return { ...prev, cuisine: updatedCuisines }
      }
      return { ...prev, [filterType]: value }
    })
  }
const navigate = useNavigate();

  const clearFilters = () => {
    setFilters({
      cuisine: [],
      rating: '',
      deliveryTime: '',
      costForTwo: '',
      offers: false,
      pureVeg: false,
      sortBy: 'relevance'
    })
  }

  const activeFilterCount = Object.values(filters).filter(value => 
    Array.isArray(value) ? value.length > 0 : Boolean(value)
  ).length

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              {/* Back Button */}
            <button
              onClick={() => navigate(-1)} // go back one page
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
            >
              ← Back
            </button>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                Restaurants {currentLocation && `in ${currentLocation.name}`}
              </h1>
              {searchQuery && (
                <p className="text-gray-600 mt-2">
                  Showing results for "{searchQuery}"
                </p>
              )}
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <FiFilter />
                <span>Filters</span>
                {activeFilterCount > 0 && (
                  <span className="bg-orange-500 text-white text-xs px-2 py-1 rounded-full">
                    {activeFilterCount}
                  </span>
                )}
              </button>
              
              <select
                value={filters.sortBy}
                onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="relevance">Relevance</option>
                <option value="rating">Rating: High to Low</option>
                <option value="deliveryTime">Delivery Time</option>
                <option value="costLowToHigh">Cost: Low to High</option>
                <option value="costHighToLow">Cost: High to Low</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="bg-white border-b border-gray-200 shadow-sm">
          <div className="container mx-auto px-4 py-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
              <div className="flex gap-2">
                <button
                  onClick={clearFilters}
                  className="text-orange-600 hover:text-orange-700 text-sm font-medium"
                >
                  Clear All
                </button>
                <button
                  onClick={() => setShowFilters(false)}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <FiX className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Cuisine Filter */}
              <div>
                <h3 className="font-medium text-gray-900 mb-3">Cuisine</h3>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {availableCuisines.map(cuisine => (
                    <label key={cuisine} className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={filters.cuisine.includes(cuisine)}
                        onChange={() => handleFilterChange('cuisine', cuisine)}
                        className="rounded text-orange-600 focus:ring-orange-500"
                      />
                      <span className="text-sm text-gray-700">{cuisine}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Rating Filter */}
              <div>
                <h3 className="font-medium text-gray-900 mb-3">Rating</h3>
                <div className="space-y-2">
                  {['4.5', '4.0', '3.5', '3.0'].map(rating => (
                    <label key={rating} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="rating"
                        value={rating}
                        checked={filters.rating === rating}
                        onChange={() => handleFilterChange('rating', rating)}
                        className="text-orange-600 focus:ring-orange-500"
                      />
                      <span className="text-sm text-gray-700">{rating}+</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Delivery Time Filter */}
              <div>
                <h3 className="font-medium text-gray-900 mb-3">Delivery Time</h3>
                <div className="space-y-2">
                  {['30', '45', '60'].map(time => (
                    <label key={time} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="deliveryTime"
                        value={time}
                        checked={filters.deliveryTime === time}
                        onChange={() => handleFilterChange('deliveryTime', time)}
                        className="text-orange-600 focus:ring-orange-500"
                      />
                      <span className="text-sm text-gray-700">Up to {time} min</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Cost Filter */}
              <div>
                <h3 className="font-medium text-gray-900 mb-3">Cost for Two</h3>
                <div className="space-y-2">
                  {['300', '600', '900'].map(cost => (
                    <label key={cost} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="costForTwo"
                        value={cost}
                        checked={filters.costForTwo === cost}
                        onChange={() => handleFilterChange('costForTwo', cost)}
                        className="text-orange-600 focus:ring-orange-500"
                      />
                      <span className="text-sm text-gray-700">Up to ₹{cost}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Additional Filters */}
              <div className="md:col-span-2 lg:col-span-4">
                <h3 className="font-medium text-gray-900 mb-3">Other Filters</h3>
                <div className="flex flex-wrap gap-4">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={filters.offers}
                      onChange={(e) => handleFilterChange('offers', e.target.checked)}
                      className="rounded text-orange-600 focus:ring-orange-500"
                    />
                    <span className="text-sm text-gray-700">Offers Available</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={filters.pureVeg}
                      onChange={(e) => handleFilterChange('pureVeg', e.target.checked)}
                      className="rounded text-orange-600 focus:ring-orange-500"
                    />
                    <span className="text-sm text-gray-700">Pure Veg</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Active Filters Bar */}
      {activeFilterCount > 0 && (
        <div className="bg-gray-100 border-b border-gray-200">
          <div className="container mx-auto px-4 py-3">
            <div className="flex flex-wrap gap-2">
              {filters.cuisine.map(cuisine => (
                <span
                  key={cuisine}
                  className="bg-white border border-gray-300 px-3 py-1 rounded-full text-sm flex items-center gap-1"
                >
                  {cuisine}
                  <button
                    onClick={() => handleFilterChange('cuisine', cuisine)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <FiX className="w-3 h-3" />
                  </button>
                </span>
              ))}
              
              {filters.rating && (
                <span className="bg-white border border-gray-300 px-3 py-1 rounded-full text-sm flex items-center gap-1">
                  {filters.rating}+ Rating
                  <button
                    onClick={() => handleFilterChange('rating', '')}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <FiX className="w-3 h-3" />
                  </button>
                </span>
              )}
              
              {filters.offers && (
                <span className="bg-white border border-gray-300 px-3 py-1 rounded-full text-sm flex items-center gap-1">
                  Offers
                  <button
                    onClick={() => handleFilterChange('offers', false)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <FiX className="w-3 h-3" />
                  </button>
                </span>
              )}
              
             
             
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-8">
        {filteredRestaurants.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredRestaurants.map(restaurant => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-4 text-gray-400">
              <FiSearch className="w-full h-full" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No restaurants found</h3>
            <p className="text-gray-600 mb-6">Try adjusting your search or filter criteria</p>
            <button
              onClick={clearFilters}
              className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Restaurants