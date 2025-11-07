import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../../context/AuthContext'
import { useLocation } from '../../../context/LocationContext'
import { useCart } from '../../../context/CartContext'
import { restaurantService } from '../../../services/restaurantService'
import LocationModal from '../modals/LocationModal'
import './Navbar.css'

const Navbar = () => {
  const { user, logout } = useAuth()
  const { currentLocation, setCurrentLocation, locations } = useLocation()
  const { getTotalItems } = useCart()
  const navigate = useNavigate()
  
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [showSearchResults, setShowSearchResults] = useState(false)
  const [isSearchFocused, setIsSearchFocused] = useState(false)
  const [showLocationModal, setShowLocationModal] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  
  const searchRef = useRef(null)
  const userMenuRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSearchResults(false)
        setIsSearchFocused(false)
      }
      
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSearch = async (query) => {
    setSearchQuery(query)
    if (query.length > 2) {
      try {
        const results = await restaurantService.searchRestaurants(query)
        setSearchResults(results)
        setShowSearchResults(true)
      } catch (error) {
        console.error('Search failed:', error)
      }
    } else {
      setShowSearchResults(false)
    }
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/restaurants?search=${encodeURIComponent(searchQuery)}`)
      setShowSearchResults(false)
      setSearchQuery('')
    }
  }

  const handleResultClick = (result) => {
    if (result.type === 'restaurant') {
      navigate(`/restaurant/${result.id}`)
    } else if (result.type === 'food') {
      navigate(`/food/${result.id}`)
    }
    setSearchQuery('')
    setShowSearchResults(false)
  }

  const handleLocationSelect = (location) => {
    setCurrentLocation(location)
    setShowLocationModal(false)
  }

  const detectCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          const detectedLocation = {
            id: 'current',
            name: 'Current Location',
            coordinates: { lat: latitude, lng: longitude }
          }
          setCurrentLocation(detectedLocation)
        },
        (error) => {
          console.error('Error getting location:', error)
          setShowLocationModal(true)
        }
      )
    } else {
      setShowLocationModal(true)
    }
  }

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white shadow-lg backdrop-blur-sm bg-opacity-95' 
          : 'bg-white bg-opacity-90 backdrop-blur-sm'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4 lg:space-x-6">
              <Link 
                to="/home" 
                className="flex items-center space-x-2 transform transition-transform hover:scale-105"
              >
                <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                  🍔
                </div>
                <span className="font-bold text-xl bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                  FoodExpress
                </span>
              </Link>
              
              <div 
                className="hidden md:flex items-center space-x-1 px-3 py-2 rounded-lg cursor-pointer transition-all duration-200 hover:bg-gray-100 group"
                onClick={() => setShowLocationModal(true)}
              >
                <div className="w-5 h-5 bg-orange-100 rounded-full flex items-center justify-center">
                  <span className="text-xs text-orange-600">📍</span>
                </div>
                <span className="text-sm font-medium text-gray-700 truncate max-w-xs">
                  {currentLocation ? currentLocation.name : 'Select Location'}
                </span>
                <svg 
                  className="w-4 h-4 text-gray-400 transition-transform group-hover:rotate-180" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            {/* Search Section */}
            <div className="flex-1 max-w-2xl mx-4 lg:mx-8" ref={searchRef}>
              <form onSubmit={handleSearchSubmit} className="relative">
                <div className={`relative flex items-center transition-all duration-300 ${
                  isSearchFocused ? 'ring-2 ring-orange-500 shadow-lg' : 'ring-1 ring-gray-200'
                } rounded-full bg-white overflow-hidden`}>
                  <input
                    type="text"
                    placeholder="Search for restaurants or food..."
                    value={searchQuery}
                    onChange={(e) => handleSearch(e.target.value)}
                    onFocus={() => setIsSearchFocused(true)}
                    className="flex-1 py-3 pl-5 pr-12 bg-transparent border-none outline-none text-gray-700 placeholder-gray-400"
                  />
                  <button 
                    type="submit" 
                    className="absolute right-2 p-2 bg-orange-500 rounded-full transition-all duration-200 hover:bg-orange-600 active:scale-95"
                  >
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </button>
                </div>
                
                {/* Search Results Dropdown */}
                {showSearchResults && searchResults.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden animate-fadeIn">
                    <div className="p-3 border-b border-gray-100">
                      <h4 className="font-semibold text-gray-700">Search Results</h4>
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {searchResults.slice(0, 6).map((result, index) => (
                        <div 
                          key={index} 
                          className="flex items-center p-3 cursor-pointer transition-all duration-200 hover:bg-orange-50 border-b border-gray-100 last:border-b-0"
                          onClick={() => handleResultClick(result)}
                        >
                          <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-3">
                            <span className="text-sm">{result.type === 'restaurant' ? '🏪' : '🍕'}</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-gray-900 truncate">{result.name}</div>
                            <div className="text-sm text-gray-500 truncate">
                              {result.type === 'restaurant' 
                                ? result.cuisine.join(', ') 
                                : `₹${result.price} • ${result.restaurant}`
                              }
                            </div>
                          </div>
                          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </div>
                      ))}
                    </div>
                    {searchQuery && (
                      <div 
                        className="p-3 bg-gray-50 cursor-pointer transition-colors duration-200 hover:bg-gray-100 text-center"
                        onClick={() => {
                          navigate(`/restaurants?search=${encodeURIComponent(searchQuery)}`)
                          setShowSearchResults(false)
                        }}
                      >
                        <span className="text-orange-600 font-medium">View all results for "{searchQuery}"</span>
                      </div>
                    )}
                  </div>
                )}
              </form>
            </div>

            {/* Right Section */}
            <div className="flex items-center space-x-3 lg:space-x-4">
              {/* Mobile Location Button */}
              <button 
                className="md:hidden p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
                onClick={() => setShowLocationModal(true)}
              >
                <span className="text-orange-600">📍</span>
              </button>

              {/* User Menu */}
              {user ? (
                <div className="relative" ref={userMenuRef}>
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center space-x-2 p-2 rounded-lg transition-all duration-200 hover:bg-gray-100 group"
                  >
                    <div className="w-8 h-8 bg-gradient-to-r from-orange-400 to-red-400 rounded-full flex items-center justify-center text-white font-semibold">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="hidden lg:block font-medium text-gray-700">
                      {user.name.split(' ')[0]}
                    </span>
                    <svg 
                      className={`w-4 h-4 text-gray-400 transition-transform ${showUserMenu ? 'rotate-180' : ''}`} 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  {/* User Dropdown */}
                  {showUserMenu && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden animate-fadeIn">
                      <div className="p-2">
                        <div className="px-3 py-2 border-b border-gray-100">
                          <div className="font-medium text-gray-900">{user.name}</div>
                          <div className="text-sm text-gray-500">{user.email}</div>
                        </div>
                        
                        <Link
                          to="/orders"
                          className="flex items-center px-3 py-2 text-gray-700 hover:bg-orange-50 rounded-lg transition-colors"
                          onClick={() => setShowUserMenu(false)}
                        >
                          <span className="w-5 h-5 mr-2">📋</span>
                          My Orders
                        </Link>
                        
                        <Link
                          to="/favorites"
                          className="flex items-center px-3 py-2 text-gray-700 hover:bg-orange-50 rounded-lg transition-colors"
                          onClick={() => setShowUserMenu(false)}
                        >
                          <span className="w-5 h-5 mr-2">❤️</span>
                          Favorites
                        </Link>
                        
                        <Link
                          to="/profile"
                          className="flex items-center px-3 py-2 text-gray-700 hover:bg-orange-50 rounded-lg transition-colors"
                          onClick={() => setShowUserMenu(false)}
                        >
                          <span className="w-5 h-5 mr-2">⚙️</span>
                          Profile
                        </Link>
                        
                        <div className="border-t border-gray-100 my-1"></div>
                        
                        <button
                          onClick={() => { logout(); setShowUserMenu(false); }}
                          className="flex items-center w-full px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <span className="w-5 h-5 mr-2">🚪</span>
                          Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <button 
                  onClick={() => navigate('/login')} 
                  className="px-4 py-2 bg-orange-500 text-white rounded-lg font-medium transition-all duration-200 hover:bg-orange-600 hover:shadow-lg transform hover:-translate-y-0.5"
                >
                  Login
                </button>
              )}
              
              {/* Favorites Button */}
              <Link 
                to="/favorites" 
                className="p-2 rounded-lg transition-all duration-200 hover:bg-gray-100 group relative"
              >
                <svg className="w-6 h-6 text-gray-600 group-hover:text-red-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </Link>
              
              {/* Cart Button */}
              <Link 
                to="/cart" 
                className="p-2 rounded-lg transition-all duration-200 hover:bg-gray-100 group relative"
              >
                <svg className="w-6 h-6 text-gray-600 group-hover:text-orange-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6h9M17 13v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6" />
                </svg>
                {getTotalItems() > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-orange-500 text-white text-xs font-bold rounded-full flex items-center justify-center transform group-hover:scale-110 transition-transform">
                    {getTotalItems()}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <LocationModal
        isOpen={showLocationModal}
        onClose={() => setShowLocationModal(false)}
        onSelectLocation={handleLocationSelect}
        onDetectLocation={detectCurrentLocation}
        currentLocation={currentLocation}
        locations={locations}
      />

      <div className="h-16"></div>
    </>
  )
}

export default Navbar