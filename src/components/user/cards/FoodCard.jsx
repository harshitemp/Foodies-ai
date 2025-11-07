import { useState } from 'react'
import { useCart } from '../../../context/CartContext'
import Button from '../../common/Button'
import Modal from '../../common/Modal'
import './FoodCard.css'

const FoodCard = ({ foodItem, restaurant }) => {
  const [quantity, setQuantity] = useState(0)
  const [showCustomization, setShowCustomization] = useState(false)
  const [customizations, setCustomizations] = useState({})
  const { addItem, items, updateQuantity } = useCart()

  const cartItem = items.find(item => item.id === foodItem.id)

  const handleAddToCart = () => {
    if (foodItem.customizable) {
      setShowCustomization(true)
    } else {
      addItem(foodItem, restaurant)
      setQuantity(1)
    }
  }

  const handleCustomizedAdd = () => {
    const customizedItem = {
      ...foodItem,
      customizations,
      price: foodItem.price + calculateCustomizationPrice(),
      id: `${foodItem.id}-${Date.now()}` // Unique ID for customized items
    }
    
    addItem(customizedItem, restaurant)
    setQuantity(1)
    setShowCustomization(false)
    setCustomizations({})
  }

  const handleIncrement = () => {
    const newQuantity = (cartItem?.quantity || 0) + 1
    updateQuantity(foodItem.id, newQuantity)
    setQuantity(newQuantity)
  }

  const handleDecrement = () => {
    const newQuantity = (cartItem?.quantity || 0) - 1
    if (newQuantity === 0) {
      setQuantity(0)
    } else {
      updateQuantity(foodItem.id, newQuantity)
      setQuantity(newQuantity)
    }
  }

  const handleCustomizationChange = (optionId, value) => {
    setCustomizations(prev => ({
      ...prev,
      [optionId]: value
    }))
  }

  const calculateCustomizationPrice = () => {
    return Object.values(customizations).reduce((total, option) => {
      return total + (option.selected ? option.price : 0)
    }, 0)
  }

  const currentQuantity = cartItem?.quantity || quantity

  return (
    <>
      <div className="food-card">
        <div className="food-info">
          {foodItem.isVeg !== undefined && (
            <div className={`food-badge ${foodItem.isVeg ? 'veg' : 'non-veg'}`}>
              {foodItem.isVeg ? '🟢 Veg' : '🔴 Non-Veg'}
            </div>
          )}
          <h3 className="food-name">{foodItem.name}</h3>
          <p className="food-price">₹{foodItem.price}</p>
          <p className="food-description">{foodItem.description}</p>
          {foodItem.customizable && (
            <p className="customizable-text">Customizable • Click ADD to customize</p>
          )}
        </div>
        
        <div className="food-image">
          <img src={foodItem.image} alt={foodItem.name} loading="lazy" />
          {currentQuantity > 0 ? (
            <div className="quantity-controls">
              <button className="quantity-btn" onClick={handleDecrement} aria-label="Decrease quantity">-</button>
              <span className="quantity">{currentQuantity}</span>
              <button className="quantity-btn" onClick={handleIncrement} aria-label="Increase quantity">+</button>
            </div>
          ) : (
            <Button 
              size="small" 
              className="add-btn"
              onClick={handleAddToCart}
              aria-label={`Add ${foodItem.name} to cart`}
            >
              ADD
            </Button>
          )}
        </div>
      </div>

      <Modal
        isOpen={showCustomization}
        onClose={() => setShowCustomization(false)}
        title={`Customize ${foodItem.name}`}
        size="large"
      >
        <div className="customization-modal">
          <div className="customization-options">
            {foodItem.customizationOptions?.map(option => (
              <div key={option.id} className="customization-option">
                <h4>{option.name} {option.required && <span className="required">*</span>}</h4>
                <div className="option-choices">
                  {option.choices.map(choice => (
                    <label key={choice.id} className="choice-label">
                      <input
                        type={option.type === 'single' ? 'radio' : 'checkbox'}
                        name={option.id}
                        value={choice.id}
                        checked={customizations[option.id]?.id === choice.id}
                        onChange={() => handleCustomizationChange(option.id, {
                          ...choice,
                          selected: true
                        })}
                        required={option.required}
                      />
                      <span className="choice-text">
                        {choice.name} {choice.price > 0 && `(+₹${choice.price})`}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="customization-summary">
            <div className="customization-total">
              Total: ₹{foodItem.price + calculateCustomizationPrice()}
            </div>
            <Button onClick={handleCustomizedAdd}>
              Add to Cart
            </Button>
          </div>
        </div>
      </Modal>
    </>
  )
}

export default FoodCard