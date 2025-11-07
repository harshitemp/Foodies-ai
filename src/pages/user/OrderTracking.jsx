import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useOrder } from '../../context/OrderContext'
import Alert from "../../components/common/Alert";
import Loader from "../../components/common/Loader";
import './OrderTracking.css'

const OrderTracking = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getOrderById } = useOrder()

  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchOrder = () => {
      const orderData = getOrderById(id)
      setOrder(orderData)
      setLoading(false)
    }

    // Simulate loading delay
    setTimeout(fetchOrder, 1000)
  }, [id, getOrderById])

  if (loading) {
    return <Loader />
  }

  if (!order) {
    return (
      <div className="container">
        <Alert type="error" message="Order not found" />
      </div>
    )
  }

  const getStatusSteps = () => {
    const steps = [
      { status: 'confirmed', label: 'Order Confirmed', description: 'Your order has been confirmed' },
      { status: 'preparing', label: 'Preparing Food', description: 'Restaurant is preparing your food' },
      { status: 'on_the_way', label: 'On the Way', description: 'Driver is on the way with your food' },
      { status: 'delivered', label: 'Delivered', description: 'Your food has been delivered' }
    ]

    const currentIndex = steps.findIndex(step => step.status === order.status)
    return steps.map((step, index) => ({
      ...step,
      completed: index < currentIndex,
      current: index === currentIndex
    }))
  }

  const statusSteps = order ? getStatusSteps() : []

  return (
    <div className="order-tracking-page container">
      
      {/* Order Header */}
      <div className="order-header flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Order #{order.id}</h1>
          <div 
            className="order-status-badge mt-1 inline-block px-3 py-1 rounded-lg text-sm font-medium"
            style={{ 
              backgroundColor: getStatusColor(order.status) + '20',
              color: getStatusColor(order.status)
            }}
          >
            {order.status.replace('_', ' ').toUpperCase()}
          </div>
        </div>

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
        >
          ← Back
        </button>
      </div>

      {/* Tracking Timeline */}
      <div className="tracking-timeline mb-8">
        {statusSteps.map((step, index) => (
          <div key={step.status} className="timeline-step">
            <div className="step-indicator">
              <div className={`indicator ${step.completed ? 'completed' : ''} ${step.current ? 'current' : ''}`}>
                {step.completed ? '✓' : index + 1}
              </div>
              {index < statusSteps.length - 1 && (
                <div className={`connector ${step.completed ? 'completed' : ''}`}></div>
              )}
            </div>
            <div className="step-content">
              <h3 className={`step-title ${step.current ? 'current' : ''}`}>
                {step.label}
              </h3>
              <p className="step-description">{step.description}</p>
              {step.current && (
                <p className="step-time">Estimated time: 25-35 minutes</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Order Details */}
      <div className="order-details space-y-8">
        
        {/* Summary */}
        <div className="detail-section">
          <h2 className="text-xl font-semibold mb-3">Order Summary</h2>
          <div className="restaurant-info mb-3">
            <h3 className="font-medium">{order.restaurant.name}</h3>
            <p className="text-gray-600">{order.restaurant.cuisine.join(', ')}</p>
          </div>
          
          <div className="order-items divide-y">
            {order.items.map(item => (
              <div key={item.id} className="order-item flex justify-between py-2">
                <span>{item.quantity} × {item.name}</span>
                <span>₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>
          
          <div className="order-totals mt-4 space-y-2">
            <div className="total-row flex justify-between">
              <span>Item Total</span>
              <span>₹{order.items.reduce((total, item) => total + (item.price * item.quantity), 0)}</span>
            </div>
            <div className="total-row flex justify-between">
              <span>Delivery Fee</span>
              <span>{order.restaurant.deliveryPrice === 0 ? 'FREE' : `₹${order.restaurant.deliveryPrice}`}</span>
            </div>
            <div className="total-row flex justify-between">
              <span>Tax</span>
              <span>₹{(order.total * 0.05).toFixed(2)}</span>
            </div>
            <div className="total-row final flex justify-between font-bold">
              <span>Total</span>
              <span>₹{order.total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Address */}
        <div className="detail-section">
          <h2 className="text-xl font-semibold mb-3">Delivery Address</h2>
          <div className="address-info text-gray-700">
            <h3 className="font-medium">{order.address.type}</h3>
            <p>{order.address.address}</p>
            <p>{order.address.area}, {order.address.city}</p>
            <p>{order.address.state} - {order.address.pincode}</p>
          </div>
        </div>

        {/* Payment */}
        <div className="detail-section">
          <h2 className="text-xl font-semibold mb-3">Payment Method</h2>
          <div className="payment-info text-gray-700">
            <p>{order.paymentMethod.toUpperCase()}</p>
            <p className="payment-status font-medium">Paid: ₹{order.total.toFixed(2)}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

// Helper function to get status color
const getStatusColor = (status) => {
  switch (status) {
    case 'confirmed': return '#ff7000'
    case 'preparing': return '#ffa500'
    case 'on_the_way': return '#007bff'
    case 'delivered': return '#28a745'
    case 'cancelled': return '#dc3545'
    default: return '#6c757d'
  }
}

export default OrderTracking
