import { useState, useEffect } from 'react'
import { useParams,useNavigate } from 'react-router-dom'
import { restaurantService } from '../../services/restaurantService'
import { useCart } from '../../context/CartContext'
import FoodCard from '../../components/user/cards/FoodCard'
import Alert from "../../components/common/Alert";
import Loader from "../../components/common/Loader";
const RestaurantDetail = () => {
  const { id } = useParams()
  const [restaurant, setRestaurant] = useState(null)
  const [menu, setMenu] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeCategory, setActiveCategory] = useState(null)
  const [isSticky, setIsSticky] = useState(false)
  const { restaurant: cartRestaurant, getTotalItems } = useCart()

  useEffect(() => {
    const fetchRestaurantDetails = async () => {
      setLoading(true)
      try {
        const restaurantData = await restaurantService.getRestaurantById(id)
        setRestaurant(restaurantData)
        
        const menuData = await restaurantService.getMenuByRestaurantId(id)
        
        // Remove duplicate items from each category
        const processedMenu = menuData.map(category => ({
          ...category,
          items: category.items.filter((item, index, self) => 
            index === self.findIndex(i => i.id === item.id)
          )
        }))
        
        setMenu(processedMenu)
        
        // Set the first category as active by default
        if (processedMenu.length > 0) {
          setActiveCategory(processedMenu[0].id)
        }
      } catch (error) {
        setError('Failed to load restaurant details')
        console.error('Error:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchRestaurantDetails()
  }, [id])

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 200)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
const navigate = useNavigate();
  const scrollToCategory = (categoryId) => {
    setActiveCategory(categoryId)
    const element = document.getElementById(`category-${categoryId}`)
    if (element) {
      const offsetTop = element.offsetTop - 120 // Adjust for sticky header
      window.scrollTo({ top: offsetTop, behavior: 'smooth' })
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader />
      </div>
    )
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Alert type="error" message={error} />
      </div>
    )
  }

  if (!restaurant) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Alert type="error" message="Restaurant not found" />
      </div>
    )
  }

  const showCartWarning = cartRestaurant && cartRestaurant.id !== restaurant.id
  const totalItems = getTotalItems()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sticky Header */}
      <div className={`fixed top-0 left-0 right-0 bg-white shadow-md z-40 transition-all duration-300 ${isSticky ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="max-w-xs">
            <h1 className="text-lg font-bold text-gray-800 truncate">{restaurant.name}</h1>
            <p className="text-sm text-gray-600 truncate">{restaurant.cuisine.join(', ')}</p>
          </div>
          {totalItems > 0 && (
            <button 
              onClick={() => window.location.href = '/cart'}
              className="bg-orange-500 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2"
            >
              <span>{totalItems} Item{totalItems !== 1 ? 's' : ''}</span>
              <span>•</span>
              <span>View Cart</span>
            </button>
          )}
        </div>
      </div>

      {/* Restaurant Header */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-full md:w-1/3 lg:w-1/4">
              <div className="rounded-xl overflow-hidden shadow-md h-48 md:h-56">
                
                <img 
                  src={restaurant.image} 
                  alt={restaurant.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
  <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
    {restaurant.name}
  </h1>
  <button
    onClick={() => navigate(-2)}
    className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
  >
    ← Back
  </button>
</div>

<p className="text-gray-600 mb-4">{restaurant.cuisine.join(', ')}</p>

              <div className="flex flex-wrap items-center gap-4 mb-4">
                <div className="flex items-center bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                  <span className="mr-1">⭐</span>
                  {restaurant.rating}
                </div>
                <div className="text-gray-600">{restaurant.deliveryTime}</div>
                <div className="text-gray-600">₹{restaurant.costForTwo} for two</div>
              </div>
              
              {restaurant.offer && (
                <div className="bg-orange-50 border border-orange-200 text-orange-700 px-4 py-2 rounded-lg mb-4">
                  🎉 {restaurant.offer}
                </div>
              )}
              
              <div className="text-sm text-gray-600">
                {restaurant.address}
              </div>
            </div>
          </div>
        </div>
      </div>

      {showCartWarning && (
        <div className="container mx-auto px-4 py-3">
          <Alert 
            type="warning" 
            message="Your cart contains items from another restaurant. Adding items here will clear your current cart." 
          />
        </div>
      )}

      {/* Categories Navigation */}
      <div className="sticky top-0 bg-white shadow-md z-30">
        <div className="container mx-auto px-4">
          <div className="flex overflow-x-auto gap-4 py-4 hide-scrollbar">
            {menu.map(category => (
              <button
                key={category.id}
                onClick={() => scrollToCategory(category.id)}
                className={`whitespace-nowrap px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeCategory === category.id
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Sections */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {menu.map(category => (
            <div key={category.id} id={`category-${category.id}`} className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-orange-500">
                {category.name}
              </h2>
              
              <div className="grid gap-6 md:grid-cols-1">
                {category.items.map(item => (
                  <FoodCard 
                    key={item.id}
                    foodItem={item} 
                    restaurant={restaurant}
                    showImage={true}
                    className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow"
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Cart Button (Mobile) */}
      {totalItems > 0 && (
        <div className="fixed bottom-6 right-6 z-50 md:hidden">
          <button
            onClick={() => window.location.href = '/cart'}
            className="bg-orange-500 text-white p-4 rounded-full shadow-lg hover:bg-orange-600 transition-colors flex items-center justify-center"
          >
            <div className="flex items-center">
              <span className="text-lg font-bold mr-2">{totalItems}</span>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6h9M17 13v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6" />
              </svg>
            </div>
          </button>
        </div>
      )}
    </div>
  )
}

export default RestaurantDetail