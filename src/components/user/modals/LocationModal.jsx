import { useState, useEffect } from 'react'
import { locationService } from '../../../services/locationService'

const LocationModal = ({ isOpen, onClose, onSelectLocation, currentLocation }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [locations, setLocations] = useState([])
  const [filteredLocations, setFilteredLocations] = useState([])
  const [isDetecting, setIsDetecting] = useState(false)
  const [isSearching, setIsSearching] = useState(false)

  useEffect(() => {
    if (isOpen) {
      // Load initial locations when modal opens
      setLocations([
        {
          id: 1,
          name: "Connaught Place",
          address: "Connaught Place, New Delhi",
          city: "New Delhi",
          state: "Delhi",
          pincode: "110001",
          type: "Commercial"
        },
        {
          id: 2,
          name: "Bandra Kurla Complex",
          address: "Bandra Kurla Complex, Mumbai",
          city: "Mumbai",
          state: "Maharashtra",
          pincode: "400051",
          type: "Commercial"
        },
        {
          id: 3,
          name: "Electronic City",
          address: "Electronic City, Bengaluru",
          city: "Bengaluru",
          state: "Karnataka",
          pincode: "560100",
          type: "Commercial"
        },
        {
          id: 4,
          name: "Hitech City",
          address: "Hitech City, Hyderabad",
          city: "Hyderabad",
          state: "Telangana",
          pincode: "500081",
          type: "Commercial"
        }
      ])
      setFilteredLocations([
        {
          id: 1,
          name: "Connaught Place",
          address: "Connaught Place, New Delhi",
          city: "New Delhi",
          state: "Delhi",
          pincode: "110001",
          type: "Commercial"
        },
        {
          id: 2,
          name: "Bandra Kurla Complex",
          address: "Bandra Kurla Complex, Mumbai",
          city: "Mumbai",
          state: "Maharashtra",
          pincode: "400051",
          type: "Commercial"
        },
        {
          id: 3,
          name: "Electronic City",
          address: "Electronic City, Bengaluru",
          city: "Bengaluru",
          state: "Karnataka",
          pincode: "560100",
          type: "Commercial"
        },
        {
          id: 4,
          name: "Hitech City",
          address: "Hitech City, Hyderabad",
          city: "Hyderabad",
          state: "Telangana",
          pincode: "500081",
          type: "Commercial"
        }
      ])
    }
  }, [isOpen])

  useEffect(() => {
    if (searchTerm) {
      handleSearch(searchTerm)
    } else {
      setFilteredLocations(locations)
    }
  }, [searchTerm, locations])

  const handleSearch = async (query) => {
    setIsSearching(true)
    try {
      const results = await locationService.searchLocation(query)
      setFilteredLocations(results)
    } catch (error) {
      console.error('Search failed:', error)
      setFilteredLocations(locations)
    } finally {
      setIsSearching(false)
    }
  }

  const handleDetectLocation = async () => {
    setIsDetecting(true)
    try {
      const detectedLocation = await locationService.detectLocation()
      onSelectLocation(detectedLocation)
      onClose()
    } catch (error) {
      console.error('Location detection failed:', error)
      alert('Could not detect your location. Please select manually.')
    } finally {
      setIsDetecting(false)
    }
  }

  const handleLocationSelect = (location) => {
    onSelectLocation(location)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 transition-opacity" aria-hidden="true">
          <div className="absolute inset-0 bg-gray-500 bg-opacity-75" onClick={onClose}></div>
        </div>

        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
          <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div className="sm:flex sm:items-start">
              <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                  Select Your Location
                </h3>
                
                {/* Search Input */}
                <div className="relative mb-4">
                  <input
                    type="text"
                    placeholder="Search for area, street name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                  <svg className="absolute right-3 top-2.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>

                {/* Detect Location Button */}
                <button
                  onClick={handleDetectLocation}
                  disabled={isDetecting}
                  className="w-full flex items-center justify-center space-x-2 py-3 mb-4 bg-orange-50 text-orange-600 rounded-lg border border-orange-200 hover:bg-orange-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isDetecting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-orange-600" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Detecting...</span>
                    </>
                  ) : (
                    <>
                      <span>📍</span>
                      <span>Detect Current Location</span>
                    </>
                  )}
                </button>

                {/* Locations List */}
                <div className="max-h-60 overflow-y-auto">
                  {isSearching ? (
                    <div className="text-center py-4">
                      <svg className="animate-spin mx-auto h-5 w-5 text-orange-600" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    </div>
                  ) : filteredLocations.length > 0 ? (
                    filteredLocations.map((location) => (
                      <div
                        key={location.id}
                        className={`p-3 border-b border-gray-100 cursor-pointer transition-colors hover:bg-orange-50 ${
                          currentLocation?.id === location.id ? 'bg-orange-50 border-orange-200' : ''
                        }`}
                        onClick={() => handleLocationSelect(location)}
                      >
                        <div className="font-medium text-gray-900">{location.name}</div>
                        <div className="text-sm text-gray-500">{location.address}</div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-4 text-gray-500">
                      No locations found
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <button
              type="button"
              className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
              onClick={onClose}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LocationModal