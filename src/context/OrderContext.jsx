import { createContext, useContext, useState, useEffect } from 'react'
import { orderService } from '../services/orderService'

const OrderContext = createContext()

export const useOrder = () => {
  const context = useContext(OrderContext)
  if (!context) {
    throw new Error('useOrder must be used within an OrderProvider')
  }
  return context
}

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const savedOrders = localStorage.getItem('orders')
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders))
    }
  }, [])

  const placeOrder = async (orderData) => {
    setLoading(true)
    try {
      const newOrder = await orderService.placeOrder(orderData)
      const updatedOrders = [newOrder, ...orders]
      setOrders(updatedOrders)
      localStorage.setItem('orders', JSON.stringify(updatedOrders))
      return { success: true, order: newOrder }
    } catch (error) {
      return { success: false, message: error.message }
    } finally {
      setLoading(false)
    }
  }

  const getOrderById = (id) => {
    return orders.find(order => order.id === id)
  }

  const cancelOrder = async (orderId) => {
    try {
      const cancelledOrder = await orderService.cancelOrder(orderId)
      const updatedOrders = orders.map(order => 
        order.id === orderId ? cancelledOrder : order
      )
      setOrders(updatedOrders)
      localStorage.setItem('orders', JSON.stringify(updatedOrders))
      return { success: true }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  const value = {
    orders,
    loading,
    placeOrder,
    getOrderById,
    cancelOrder
  }

  return (
    <OrderContext.Provider value={value}>
      {children}
    </OrderContext.Provider>
  )
}

export default OrderContext