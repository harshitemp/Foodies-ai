import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { useOrder } from '../../context/OrderContext'
import { useLocation } from '../../context/LocationContext'
import Button from '../../components/common/Button'
import AddressForm from '../../components/user/forms/AddressForm'
import Alert from "../../components/common/Alert";
import Loader from "../../components/common/Loader";
import Modal from '../../components/common/Modal'
import './Checkout.css'

const Checkout = () => {
  const { items, restaurant, getCartTotal, clearCart } = useCart()
  const { placeOrder, loading } = useOrder()
  const { savedAddresses, saveAddress, currentLocation } = useLocation()
  const navigate = useNavigate()
  
  const [selectedAddress, setSelectedAddress] = useState(savedAddresses[0] || null)
  const [showAddressForm, setShowAddressForm] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [error, setError] = useState('')
  const [suggestions, setSuggestions] = useState('')

  const deliveryFee = restaurant?.deliveryPrice || 0
  const tax = getCartTotal() * 0.05
  const total = getCartTotal() + deliveryFee + tax
  const savings = restaurant?.offer ? 25 : 0 // Example savings

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      setError('Please select a delivery address')
      return
    }

    const orderData = {
      restaurant,
      items,
      address: selectedAddress,
      paymentMethod,
      total,
      status: 'confirmed',
      deliveryTime: '37 mins', // Example delivery time
      distance: '4.3 kms' // Example distance
    }

    const result = await placeOrder(orderData)
    
    if (result.success) {
      clearCart()
      navigate(`/order/${result.order.id}`)
    } else {
      setError(result.message)
    }
  }

  const handleAddAddress = (addressData) => {
    const newAddress = saveAddress(addressData)
    setSelectedAddress(newAddress)
    setShowAddressForm(false)
  }

  if (items.length === 0) {
    return (
      <div className="container">
        <Alert type="error" message="Your cart is empty" />
        <Button onClick={() => navigate('/home')}>
          Browse Restaurants
        </Button>
      </div>
    )
  }

  return (
    <div className="checkout-page ">
        <button
    onClick={() => navigate(-1)}
    className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition mb-4 "
  >
    ← Back
  </button>
      <div className="checkout-container">
        <div className="checkout-left">
          {/* Delivery Address Section */}
          <section className="checkout-section">
            <div className="section-header">
              <h2>Choose a delivery address</h2>
              <p className="section-subtitle">Multiple addresses in this location</p>
            </div>
            
            <div className="address-cards">
              {savedAddresses.map(address => (
                <div 
                  key={address.id} 
                  className={`address-card ${selectedAddress?.id === address.id ? 'selected' : ''}`}
                  onClick={() => setSelectedAddress(address)}
                >
                  <div className="address-type">{address.type}</div>
                  <div className="address-details">
                    <p className="address-text">{address.address}</p>
                    <p className="address-area">{address.area}, {address.city}, {address.state} - {address.pincode}</p>
                  </div>
                  <div className="delivery-time">37 MINS</div>
                  <button className="deliver-here-btn">
                    DELIVER HERE
                  </button>
                </div>
              ))}
              
              <div 
                className="address-card add-new"
                onClick={() => setShowAddressForm(true)}
              >
                <div className="add-icon">+</div>
                <h3>ADD NEW ADDRESS</h3>
              </div>
            </div>
          </section>

          {/* Payment Section */}
          <section className="checkout-section">
            <h2>Payment</h2>
            <div className="payment-options">
              <label className="payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="card"
                  checked={paymentMethod === 'card'}
                  onChange={() => setPaymentMethod('card')}
                />
                <span>Credit/Debit Card</span>
              </label>
              
              <label className="payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="upi"
                  checked={paymentMethod === 'upi'}
                  onChange={() => setPaymentMethod('upi')}
                />
                <span>UPI</span>
              </label>
              
              <label className="payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cash"
                  checked={paymentMethod === 'cash'}
                  onChange={() => setPaymentMethod('cash')}
                />
                <span>Cash on Delivery</span>
              </label>
            </div>
          </section>
        </div>

        <div className="checkout-right">
          {/* Order Summary */}
          <div className="order-summary-card">
            <h3>Bill Details</h3>
            
            <div className="order-items">
              {items.map(item => (
                <div key={item.id} className="order-item">
                  <div className="item-name">{item.name}</div>
                  <div className="item-price">₹{item.price * item.quantity}</div>
                </div>
              ))}
            </div>
            
            <div className="bill-details">
              <div className="bill-row">
                <span>Item Total</span>
                <span>₹{getCartTotal()}</span>
              </div>
              
              <div className="bill-row">
                <span>Delivery Fee | {restaurant?.distance || '4.3 kms'}</span>
                <span className="free-text">FREE</span>
              </div>
              
              {savings > 0 && (
                <div className="bill-row savings">
                  <span>Savings</span>
                  <span className="savings-text">-₹{savings}</span>
                </div>
              )}
              
              <div className="bill-divider"></div>
              
              <div className="bill-row total">
                <span>TO PAY</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>

            <div className="secure-checkout-note">
              <div className="secure-icon">🔒</div>
              <span>SECURE CHECKOUT</span>
            </div>
          </div>

          {/* Suggestions Input */}
          <div className="suggestions-box">
            <h4>Any suggestions? We will pass it on to the restaurant</h4>
            <textarea 
              placeholder="E.g. Please send extra napkins"
              value={suggestions}
              onChange={(e) => setSuggestions(e.target.value)}
              rows="3"
            />
          </div>
          {/* Checkout Button */}
          <Button 
            onClick={handlePlaceOrder} 
            disabled={loading}
            className="place-order-btn"
          >
            {loading ? <Loader size="small" /> : 'Place Order'}
          </Button>
        </div>
      </div>

      <Modal
        isOpen={showAddressForm}
        onClose={() => setShowAddressForm(false)}
        title="Add New Address"
        size="medium"
      >
        <AddressForm 
          onSave={handleAddAddress}
          onCancel={() => setShowAddressForm(false)}
        />
      </Modal>
    </div>
  )
}

export default Checkout