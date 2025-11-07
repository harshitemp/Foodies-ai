import { useState } from 'react'
import { useLocation } from '../../context/LocationContext'
import Button from '../common/Button'
import Loader from '../common/Loader'
import './LocationSearch.css'

const LocationSearch = ({ onSelect }) => {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const { searchLocation, setLocation, detectLocation } = useLocation()

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!query.trim()) return
    
    setLoading(true)
    try {
      const locations = await searchLocation(query)
      setResults(locations)
    } catch (error) {
      console.error('Search failed:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDetectLocation = async () => {
    setLoading(true)
    try {
      const location = await detectLocation()
      if (location) {
        setLocation(location)
        if (onSelect) onSelect(location)
      }
    } catch (error) {
      console.error('Location detection failed:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSelectLocation = (location) => {
    setLocation(location)
    if (onSelect) onSelect(location)
  }

  return (
    <div className="location-search">
      <div className="detect-location">
        <Button variant="outline" onClick={handleDetectLocation} disabled={loading}>
          📍 Detect my location
        </Button>
      </div>
      
      <div className="or-divider">
        <span>or</span>
      </div>
      
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search for area, street name..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Button type="submit" disabled={loading}>
          Search
        </Button>
      </form>
      
      {loading && <Loader />}
      
      {results.length > 0 && (
        <div className="search-results">
          <h3>Search Results</h3>
          <ul>
            {results.map((location, index) => (
              <li key={index} onClick={() => handleSelectLocation(location)}>
                <div className="location-name">{location.name}</div>
                <div className="location-address">{location.address}</div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default LocationSearch