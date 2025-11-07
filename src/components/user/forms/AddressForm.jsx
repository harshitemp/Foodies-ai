import { useState } from 'react'
import { useLocation } from '../../../context/LocationContext'
import Button from '../../common/Button'
import './AddressForm.css'

const AddressForm = ({ onSave, initialData, onCancel }) => {
  const { currentLocation } = useLocation()
  const [formData, setFormData] = useState(initialData || {
    type: 'Home',
    address: '',
    area: '',
    city: currentLocation?.city || '',
    state: currentLocation?.state || '',
    pincode: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <form className="address-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Address Type</label>
        <div className="address-type">
          {['Home', 'Work', 'Other'].map(type => (
            <label key={type} className="type-option">
              <input
                type="radio"
                name="type"
                value={type}
                checked={formData.type === type}
                onChange={handleChange}
              />
              <span>{type}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="address">Address</label>
        <textarea
          id="address"
          name="address"
          value={formData.address}
          onChange={handleChange}
          required
          placeholder="House/Flat no., Building, Street"
          rows="3"
        />
      </div>

      <div className="form-group">
        <label htmlFor="area">Area</label>
        <input
          type="text"
          id="area"
          name="area"
          value={formData.area}
          onChange={handleChange}
          required
          placeholder="Area/Locality"
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="city">City</label>
          <input
            type="text"
            id="city"
            name="city"
            value={formData.city}
            onChange={handleChange}
            required
            placeholder="City"
          />
        </div>

        <div className="form-group">
          <label htmlFor="state">State</label>
          <input
            type="text"
            id="state"
            name="state"
            value={formData.state}
            onChange={handleChange}
            required
            placeholder="State"
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="pincode">Pincode</label>
        <input
          type="text"
          id="pincode"
          name="pincode"
          value={formData.pincode}
          onChange={handleChange}
          required
          placeholder="Pincode"
          pattern="[0-9]{6}"
          maxLength="6"
        />
      </div>

      <div className="form-actions">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit">
          {initialData ? 'Update Address' : 'Save Address'}
        </Button>
      </div>
    </form>
  )
}

export default AddressForm