import { useEffect, useState } from 'react'
import './Alert.css'

const Alert = ({ 
  type = 'info', 
  message, 
  onClose, 
  duration = 5000,
  className = '' 
}) => {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    if (duration) {
      const timer = setTimeout(() => {
        handleClose()
      }, duration)
      
      return () => clearTimeout(timer)
    }
  }, [duration])

  const handleClose = () => {
    setIsVisible(false)
    if (onClose) {
      setTimeout(onClose, 300) // Wait for fade out animation
    }
  }

  if (!isVisible) return null

  const icons = {
    success: '✅',
    error: '❌',
    warning: '⚠️',
    info: 'ℹ️'
  }

  return (
    <div className={`alert alert-${type} ${className}`}>
      <span className="alert-icon">{icons[type]}</span>
      <span className="alert-message">{message}</span>
      {onClose && (
        <button className="alert-close" onClick={handleClose}>
          ×
        </button>
      )}
    </div>
  )
}

export default Alert