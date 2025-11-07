import { createContext, useContext, useState, useEffect } from 'react'
import { locationService } from '../services/locationService'

const LocationContext = createContext()

export const useLocation = () => {
  const context = useContext(LocationContext)
  if (!context) {
    throw new Error('useLocation must be used within a LocationProvider')
  }
  return context
}

export const LocationProvider = ({ children }) => {
  const [currentLocation, setCurrentLocation] = useState(null)
  const [savedAddresses, setSavedAddresses] = useState([])

  useEffect(() => {
    const savedLocation = localStorage.getItem('currentLocation')
    const savedAddresses = localStorage.getItem('savedAddresses')
    
    if (savedLocation) {
      setCurrentLocation(JSON.parse(savedLocation))
    }
    
    if (savedAddresses) {
      setSavedAddresses(JSON.parse(savedAddresses))
    } else {
      // Default addresses
      setSavedAddresses([
        {
          id: 1,
          type: 'Home',
          address: '123 Main Street, Apartment 4B',
          area: 'Downtown',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400001'
        },
        {
          id: 2,
          type: 'Work',
          address: '456 Office Road, Tech Park',
          area: 'Andheri East',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400093'
        }
      ])
    }
  }, [])

  const detectLocation = async () => {
    try {
      const location = await locationService.detectLocation()
      setCurrentLocation(location)
      localStorage.setItem('currentLocation', JSON.stringify(location))
      return location
    } catch (error) {
      console.error('Failed to detect location:', error)
      return null
    }
  }

  const searchLocation = async (query) => {
    return await locationService.searchLocation(query)
  }

  const saveAddress = (address) => {
    const newAddress = {
      ...address,
      id: Date.now()
    }
    const newAddresses = [...savedAddresses, newAddress]
    setSavedAddresses(newAddresses)
    localStorage.setItem('savedAddresses', JSON.stringify(newAddresses))
  }

  const updateAddress = (id, updatedAddress) => {
    const newAddresses = savedAddresses.map(address => 
      address.id === id ? { ...updatedAddress, id } : address
    )
    setSavedAddresses(newAddresses)
    localStorage.setItem('savedAddresses', JSON.stringify(newAddresses))
  }

  const deleteAddress = (id) => {
    const newAddresses = savedAddresses.filter(address => address.id !== id)
    setSavedAddresses(newAddresses)
    localStorage.setItem('savedAddresses', JSON.stringify(newAddresses))
  }

  const setLocation = (location) => {
    setCurrentLocation(location)
    localStorage.setItem('currentLocation', JSON.stringify(location))
  }

  const value = {
    currentLocation,
    savedAddresses,
    detectLocation,
    searchLocation,
    saveAddress,
    updateAddress,
    deleteAddress,
    setLocation
  }

  return (
    <LocationContext.Provider value={value}>
      {children}
    </LocationContext.Provider>
  )
}

export default LocationContext