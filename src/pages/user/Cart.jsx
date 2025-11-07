import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import { useLocation } from '../../context/LocationContext'
import Button from '../../components/common/Button'
import Loader from '../../components/common/Loader'
import './Cart.css'

const Cart = () => {
  const { items, restaurant, updateQuantity, removeItem, getCartTotal, clearCart, getTotalItems } = useCart()
  const { user } = useAuth()
  const { currentLocation } = useLocation()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 500)
    return () => clearTimeout(timer)
  }, [])

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity === 0) {
      removeItem(itemId)
    } else {
      updateQuantity(itemId, newQuantity)
    }
  }

  const handleCheckout = () => {
    if (!user) {
      navigate('/login', { state: { from: '/checkout' } })
      return
    }
    navigate('/checkout')
  }

  if (loading) {
    return (
      <div className="cart-page">
        <div className="loading-cart">
          <Loader />
          <p>Loading your delicious items...</p>
        </div>
      </div>
    )
  }

  if (!items || items.length === 0) {
    return (
      <div className="cart-page">
        <div className="empty-cart">
          <div className="empty-cart-icon">
            <div className="cart-icon-animation">
              <span>🛒</span>
            </div>
          </div>
          <h2>Your cart feels lonely</h2>
          <p>Add some delicious food to keep it company!</p>
          <Button onClick={() => navigate('/home')} className="browse-btn">
            Explore Restaurants
          </Button>
        </div>
      </div>
    )
  }

  const deliveryFee = restaurant?.deliveryPrice || 0
  const tax = getCartTotal() * 0.05
  const total = getCartTotal() + deliveryFee + tax
  const savings = restaurant?.offer ? 25 : 0

  return (
    <div className="cart-page">
      <div className="cart-container">
       {/* Header */}
<div className="cart-header flex items-center justify-between">
  {/* Left Side: Title + Item Count */}
  <div className="flex items-center gap-3">
    <h1 className="text-2xl font-bold">Your Cart</h1>
    <div className="item-count text-gray-600">
      {getTotalItems()} {getTotalItems() === 1 ? 'item' : 'items'}
    </div>
  </div>

  {/* Right Side: Back Button */}
  <button
    onClick={() => navigate(-1)}
    className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
  >
    ← Back
  </button>
</div>

        <div className="cart-content">
          {/* Left Panel - Items */}
          <div className="cart-items-panel">
            {/* Restaurant Info */}
            <div className="restaurant-card">
              <div className="restaurant-image">
                <img src={restaurant.image} alt={restaurant.name} />
              </div>
              <div className="restaurant-details">
                <h2>{restaurant.name}</h2>
                <p className="cuisine">{restaurant.cuisine.join(', ')}</p>
                <div className="restaurant-meta">
                  <span className="rating">⭐ {restaurant.rating}</span>
                  <span className="delivery-time">{restaurant.deliveryTime} mins</span>
                  <span className="cost-for-two">₹{restaurant.costForTwo} for two</span>
                </div>
              </div>
            </div>

            {/* Cart Items */}
            <div className="items-section">
              <h3>Your Items</h3>
              <div className="items-list">
                {items.map(item => (
                  <div key={item.id} className="cart-item-card">
                    <div className="item-image">
                      <img src={item.image} alt={item.name} />
                    </div>
                    <div className="item-content">
                      <div className="item-header">
                        <h4>{item.name}</h4>
                        <span className="item-price">₹{item.price * item.quantity}</span>
                      </div>
                      {item.description && (
                        <p className="item-description">{item.description}</p>
                      )}
                      <div className="item-controls">
                        <div className="quantity-selector">
                          <button 
                            className="qty-btn minus"
                            onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                          >
                            -
                          </button>
                          <span className="quantity">{item.quantity}</span>
                          <button 
                            className="qty-btn plus"
                            onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                          >
                            +
                          </button>
                        </div>
                        <button 
                          className="remove-item"
                          onClick={() => removeItem(item.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel - Summary */}
          <div className="cart-summary-panel">
            <div className="summary-card">
              <h3>Order Summary</h3>
              
              <div className="bill-details">
                <div className="bill-row">
                  <span>Item Total</span>
                  <span>₹{getCartTotal()}</span>
                </div>
                
                <div className="bill-row">
                  <span>Delivery Fee</span>
                  <span className="free">FREE</span>
                </div>
                
                <div className="bill-row">
                  <span>GST and Restaurant Charges</span>
                  <span>₹{tax.toFixed(2)}</span>
                </div>

                {savings > 0 && (
                  <div className="bill-row savings">
                    <span>Savings</span>
                    <span className="savings-amount">-₹{savings}</span>
                  </div>
                )}
                
                <div className="divider"></div>
                
                <div className="bill-row total">
                  <span>Total Amount</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
              </div>

              <div className="delivery-info">
                <h4>Delivery Address</h4>
                {currentLocation ? (
                  <div className="address-card">
                    <div className="address-type">{currentLocation.name}</div>
                    <p className="address-details">{currentLocation.address}</p>
                    <div className="delivery-time-badge">
                      <span className="time">{restaurant?.deliveryTime || '37'} mins</span>
                    </div>
                  </div>
                ) : (
                  <div className="no-address">
                    <p>Add delivery address</p>
                    <button onClick={() => navigate('/address')}>Add Address</button>
                  </div>
                )}
              </div>

              <Button 
                onClick={handleCheckout} 
                className="checkout-btn"
                disabled={!currentLocation}
              >
                {currentLocation ? 'Proceed to Checkout' : 'Add Address to Continue'}
              </Button>

              <div className="secure-checkout">
                <span className="lock-icon">🔒</span>
                <span>Secure checkout</span>
              </div>
            </div>

            {/* Promotional Card */}
            <div className="promo-card">
              <div className="promo-icon">🎁</div>
              <div className="promo-content">
                <h4>Free delivery on your first order!</h4>
                <p>Apply code WELCOME at checkout</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart