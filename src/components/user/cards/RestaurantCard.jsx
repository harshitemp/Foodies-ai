import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { FiStar, FiClock, FiDollarSign } from 'react-icons/fi'

const RestaurantCard = ({ restaurant }) => {
  const navigate = useNavigate()
  const [imageLoaded, setImageLoaded] = useState(false)
  const [imageError, setImageError] = useState(false)

  const handleClick = () => {
    navigate(`/restaurant/${restaurant.id}`)
  }

  const handleImageLoad = () => {
    setImageLoaded(true)
  }

  const handleImageError = () => {
    setImageError(true)
    setImageLoaded(true)
  }

  return (
    <div 
      className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer overflow-hidden group"
      onClick={handleClick}
    >
      <div className="relative h-48 overflow-hidden">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gray-200 animate-pulse"></div>
        )}
        <img 
          src={imageError ? '/placeholder-restaurant.jpg' : restaurant.image} 
          alt={restaurant.name}
          className={`w-full h-full object-cover transition-opacity duration-300 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={handleImageLoad}
          onError={handleImageError}
          loading="lazy"
        />
        
        {restaurant.offer && (
          <div className="absolute top-3 left-3 bg-orange-500 text-white px-2 py-1 rounded text-xs font-semibold shadow-md group-hover:scale-105 transition-transform">
            {restaurant.offer}
          </div>
        )}
        
        <div className="absolute top-3 right-3">
          <button className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        </div>
        
        <div className="absolute bottom-3 right-3 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-xs">
          {restaurant.deliveryTime}
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 truncate mb-1 group-hover:text-orange-600 transition-colors">
          {restaurant.name}
        </h3>
        
        <p className="text-sm text-gray-600 truncate mb-3">
          {restaurant.cuisine.join(', ')}
        </p>
        
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center text-green-600 font-semibold">
            <FiStar className="w-4 h-4 mr-1" />
            {restaurant.rating}
          </div>
          
          <div className="flex items-center">
            <FiDollarSign className="w-4 h-4 mr-1" />
            {restaurant.costForTwo}
          </div>
          
          {restaurant.distance && (
            <div className="flex items-center">
              <FiMapPin className="w-4 h-4 mr-1" />
              {restaurant.distance}
            </div>
          )}
        </div>
        
        {restaurant.promotionText && (
          <div className="mt-3 pt-3 border-t border-gray-100">
            <p className="text-xs text-orange-600 font-medium">{restaurant.promotionText}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default RestaurantCard