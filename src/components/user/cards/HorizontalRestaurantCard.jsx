import { Link } from 'react-router-dom'

const HorizontalRestaurantCard = ({ restaurant }) => {
  return (
    <Link to={`/restaurant/${restaurant.id}`} className="flex-shrink-0 w-48 md:w-56 bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
      <img
        src={restaurant.image}
        alt={restaurant.name}
        className="w-full h-32 object-cover"
      />
      <div className="p-3">
        <div className="flex justify-between items-start mb-1">
          <h4 className="font-semibold text-sm text-text-primary line-clamp-1">{restaurant.name}</h4>
          <span className="ml-2 text-xs bg-green-500 text-white px-1 rounded">{restaurant.deliveryTime} min</span>
        </div>
        <p className="text-xs text-gray-600 line-clamp-1 mb-2">{restaurant.cuisine.join(', ')}</p>
        {restaurant.isPromoted && (
          <p className="text-xs text-primary-500 font-medium">{restaurant.promotionText}</p>
        )}
      </div>
    </Link>
  )
}

export default HorizontalRestaurantCard