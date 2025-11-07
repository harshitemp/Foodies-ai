import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useLocation } from '../../context/LocationContext'
import Orders from '../user/Orders'
import Button from '../../components/common/Button'
import Modal from '../../components/common/Modal'
import AddressForm from '../../components/user/forms/AddressForm'
import './Profile.css'

const Profile = () => {
  const { user, logout } = useAuth()
  const { savedAddresses, updateAddress, deleteAddress } = useLocation()
  const [editingAddress, setEditingAddress] = useState(null)
  const [showAddressForm, setShowAddressForm] = useState(false)
  const [activeSection, setActiveSection] = useState('profile')

  const handleEditAddress = (address) => {
    setEditingAddress(address)
    setShowAddressForm(true)
  }

  const handleSaveAddress = (addressData) => {
    if (editingAddress) {
      updateAddress(editingAddress.id, addressData)
    }
    setEditingAddress(null)
    setShowAddressForm(false)
  }

  const handleAddAddress = (addressData) => {
    setShowAddressForm(false)
  }

  const renderContent = () => {
    switch (activeSection) {
      case 'profile':
        return (
          <section className="profile-section">
            <h2>Personal Information</h2>
            <div className="info-card">
              <div className="info-item">
                <label>Name</label>
                <span>{user.name}</span>
              </div>
              <div className="info-item">
                <label>Email</label>
                <span>{user.email}</span>
              </div>
              <div className="info-item">
                <label>Phone</label>
                <span>{user.phone || 'Not provided'}</span>
              </div>
              <div className="info-actions">
                <Button
                  size="small"
                  onClick={() => {/* Add edit profile functionality */}}
                >
                  Edit Profile
                </Button>
              </div>
            </div>
          </section>
        )
      case 'orders':
        return (
          <section className="profile-section">
            <h2>My Orders</h2>
            <div className="orders-container">
              <Orders />

            </div>
          </section>
        )
      case 'address':
        return (
          <section className="profile-section">
            <div className="section-header">
              <h2>Saved Addresses</h2>
              <Button
                size="small"
                onClick={() => {
                  setEditingAddress(null)
                  setShowAddressForm(true)
                }}
              >
                Add New Address
              </Button>
            </div>
            <div className="addresses-grid">
              {savedAddresses.map(address => (
                <div key={address.id} className="address-card">
                  <div className="address-content">
                    <h3>{address.type}</h3>
                    <p>{address.address}</p>
                    <p>{address.area}, {address.city}, {address.state} - {address.pincode}</p>
                  </div>
                  <div className="address-actions">
                    <button
                      className="action-btn"
                      onClick={() => handleEditAddress(address)}
                    >
                      Edit
                    </button>
                    <button
                      className="action-btn delete"
                      onClick={() => deleteAddress(address.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )
      default:
        return null
    }
  }

  return (
    <div className="profile-page">
      <div className="profile-layout">
        {/* Sidebar */}
        <div className="profile-sidebar">
          <div className="sidebar-header">
            <h2>MY PROFILE</h2>
          </div>
          <nav className="sidebar-nav">
            <button
              className={`nav-item ${activeSection === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveSection('profile')}
            >
              <span>👤 Profile</span>
              {activeSection === 'profile'}
            </button>
            <button
              className={`nav-item ${activeSection === 'orders' ? 'active' : ''}`}
              onClick={() => setActiveSection('orders')}
            >
              <span>📦 Orders</span>
            </button>
            <button
              className={`nav-item ${activeSection === 'address' ? 'active' : ''}`}
              onClick={() => setActiveSection('address')}
            >
              <span>🏠 Address</span>
            </button>
            <button
              className="nav-item logout-btn"
              onClick={logout}
            >
              <span>🚪 Logout</span>
            </button>
          </nav>
        </div>

        <div className="profile-content">
          <div className="profile-sections">
            {renderContent()}
          </div>
        </div>
      </div>

      <Modal
        isOpen={showAddressForm}
        onClose={() => {
          setShowAddressForm(false)
          setEditingAddress(null)
        }}
        title={editingAddress ? 'Edit Address' : 'Add New Address'}
      >
        <AddressForm
          initialData={editingAddress}
          onSave={editingAddress ? handleSaveAddress : handleAddAddress}
          onCancel={() => {
            setShowAddressForm(false)
            setEditingAddress(null)
          }}
        />
      </Modal>
    </div>
  )
}

export default Profile