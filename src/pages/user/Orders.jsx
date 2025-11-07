import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useOrder } from '../../context/OrderContext'
import './Orders.css'

const Orders = () => {
  const { orders } = useOrder()
  const { user } = useAuth()
  const navigate = useNavigate()

  if (!user) {
    return (
      <div className="orders-container">
        <div className="auth-prompt">
          <div className="prompt-icon">🔐</div>
          <h2>Authentication Required</h2>
          <p>Please log in to view your order history</p>
          <button onClick={() => navigate('/login')} className="primary-btn">
            Login to Your Account
          </button>
        </div>
      </div>
    )
  }

  const getStatusConfig = (status) => {
    switch (status) {
      case 'confirmed': 
        return { color: '#FF9F43', bg: '#FFF6ED', label: 'Confirmed', icon: '✓' }
      case 'preparing': 
        return { color: '#FFA500', bg: '#FFF9E6', label: 'Preparing', icon: '👨‍🍳' }
      case 'on_the_way': 
        return { color: '#2E86DE', bg: '#E8F4FF', label: 'On the Way', icon: '🚚' }
      case 'delivered': 
        return { color: '#10AC84', bg: '#E8F9F3', label: 'Delivered', icon: '📦' }
      case 'cancelled': 
        return { color: '#EE5A24', bg: '#FFEFEB', label: 'Cancelled', icon: '❌' }
      default: 
        return { color: '#6c757d', bg: '#F8F9FA', label: 'Pending', icon: '⏱' }
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  // Generate a short order ID for display
  const getShortOrderId = (orderId) => {
    const idString = String(orderId);
    return idString.length > 6 ? idString.slice(-6).toUpperCase() : idString;
  }

  if (orders.length === 0) {
    return (
      <div className="orders-container">
        <div className="empty-orders">
          <div className="empty-icon">🍽️</div>
          <h2>No Orders Yet</h2>
          <p>Your culinary journey hasn't started yet. Browse restaurants and place your first order!</p>
          <button onClick={() => navigate('/')} className="primary-btn">
            Explore Restaurants
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="orders-container">
    <div className="flex items-center justify-between">
  {/* Left side (title + subtitle) */}
  <div>
    <h1 className="text-2xl font-bold text-gray-900">Your Orders</h1>
    <p className="text-gray-600">
      You have {orders.length} order{orders.length !== 1 ? "s" : ""}
    </p>
  </div>

  {/* Right side (Back button) */}
  <button
    onClick={() => navigate(-1)}
    className="ml-4 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
  >
    ← Back
  </button>
</div>
      
      <div className="orders-grid">
        {orders.map(order => {
          const statusConfig = getStatusConfig(order.status)
          
          return (
            <div key={order.id} className="order-card" onClick={() => navigate(`/order/${order.id}`)}>
              <div className="order-card-header">
                <div className="order-meta">
                  <h3>Order #{getShortOrderId(order.id)}</h3>
                  <span className="order-date">{formatDate(order.date)}</span>
                </div>
                <div 
                  className="order-status-badge"
                  style={{ 
                    color: statusConfig.color, 
                    backgroundColor: statusConfig.bg 
                  }}
                >
                  <span className="status-icon">{statusConfig.icon}</span>
                  {statusConfig.label}
                </div>
              </div>
              
              <div className="order-card-body">
                <div className="restaurant-info">
                  <div className="restaurant-image">
                    {order.restaurant.image 
                      ? <img src={order.restaurant.image} alt={order.restaurant.name} />
                      : <div className="restaurant-placeholder">🍕</div>
                    }
                  </div>
                  <div className="restaurant-details">
                    <h4>{order.restaurant.name}</h4>
                    <p className="cuisine-type">{order.restaurant.cuisine.join(' • ')}</p>
                  </div>
                </div>
                
                <div className="order-items-preview">
                  {order.items.slice(0, 2).map(item => (
                    <div key={item.id} className="item-preview">
                      <span className="item-quantity">{item.quantity} × </span>
                      <span className="item-name">{item.name}</span>
                    </div>
                  ))}
                  {order.items.length > 2 && (
                    <div className="more-items">+{order.items.length - 2} more items</div>
                  )}
                </div>
              </div>
              
              <div className="order-card-footer">
                <div className="order-total">
                  <span className="total-label">Total</span>
                  <span className="total-amount">₹{order.total.toFixed(2)}</span>
                </div>
                
                <div className="order-actions">
                  <button 
                    className="secondary-btn"
                    onClick={(e) => {
                      e.stopPropagation()
                      navigate(`/restaurant/${order.restaurant.id}`)
                    }}
                  >
                    Reorder
                  </button>
                  <button 
                    className="primary-btn"
                    onClick={(e) => {
                      e.stopPropagation()
                      navigate(`/order/${order.id}`)
                    }}
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Orders