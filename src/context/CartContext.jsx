import { createContext, useContext, useReducer, useEffect } from 'react'

const CartContext = createContext()

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM':
      const existingItem = state.items.find(item => item.id === action.payload.id)
      if (existingItem) {
        return {
          ...state,
          items: state.items.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        }
      }
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }]
      }
    
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload)
      }
    
    case 'UPDATE_QUANTITY':
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        )
      }
    
    case 'CLEAR_CART':
      return {
        ...state,
        items: [],
        restaurant: null
      }
    
    case 'SET_RESTAURANT':
      return {
        ...state,
        restaurant: action.payload
      }
    
    case 'LOAD_CART':
      return {
        ...state,
        items: action.payload
      }
    
    default:
      return state
  }
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    restaurant: null
  })

  useEffect(() => {
    const savedCart = localStorage.getItem('cart')
    if (savedCart) {
      try {
        const cartData = JSON.parse(savedCart)
        if (cartData.items && Array.isArray(cartData.items)) {
          dispatch({ type: 'LOAD_CART', payload: cartData.items })
        }
        if (cartData.restaurant) {
          dispatch({ type: 'SET_RESTAURANT', payload: cartData.restaurant })
        }
      } catch (error) {
        console.error('Failed to parse cart data from localStorage:', error)
      }
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state))
  }, [state])

  const addItem = (item, restaurant) => {
    if (state.restaurant && state.restaurant.id !== restaurant.id) {
      if (window.confirm('Your cart contains items from another restaurant. Would you like to clear the cart and add items from this restaurant?')) {
        dispatch({ type: 'CLEAR_CART' })
        dispatch({ type: 'SET_RESTAURANT', payload: restaurant })
        dispatch({ type: 'ADD_ITEM', payload: item })
      }
    } else {
      if (!state.restaurant) {
        dispatch({ type: 'SET_RESTAURANT', payload: restaurant })
      }
      dispatch({ type: 'ADD_ITEM', payload: item })
    }
  }

  const removeItem = (itemId) => {
    dispatch({ type: 'REMOVE_ITEM', payload: itemId })
    if (state.items.length === 1) {
      dispatch({ type: 'SET_RESTAURANT', payload: null })
    }
  }

  const updateQuantity = (itemId, quantity) => {
    if (quantity === 0) {
      removeItem(itemId)
    } else {
      dispatch({ type: 'UPDATE_QUANTITY', payload: { id: itemId, quantity } })
    }
  }

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' })
  }

  const getCartTotal = () => {
    return state.items.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  const getTotalItems = () => {
    return state.items.reduce((total, item) => total + item.quantity, 0)
  }

  const value = {
    items: state.items,
    restaurant: state.restaurant,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    getCartTotal,
    getTotalItems
  }

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}

export default CartContext