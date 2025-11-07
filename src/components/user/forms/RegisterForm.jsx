import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../../context/AuthContext'
import Button from '../../common/Button'
import Alert from '../../common/Alert'
import './RegisterForm.css'

const RegisterForm = ({ onSuccess, onSwitchToLogin }) => {
  const navigate = useNavigate() // for redirecting
  const [userData, setUserData] = useState({
    name: '',
    email: '',
    phone: ''
  })
  const [step, setStep] = useState('details')
  const [otp, setOtp] = useState(['', '', '', ''])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()

  const handleChange = (e) => {
    setUserData({
      ...userData,
      [e.target.name]: e.target.value
    })
  }

  const handleSendOtp = (e) => {
    e.preventDefault()
    if (!userData.email || !userData.name) {
      setError('Please fill all required fields')
      return
    }
    setError('')
    setStep('otp')
  }

  const handleOtpChange = (value, index) => {
    const newOtp = [...otp]
    newOtp[index] = value.replace(/[^0-9]/g, '').slice(0, 1)
    setOtp(newOtp)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const otpCode = otp.join('')

    if (otpCode.length !== 4) {
      setError('Please enter a valid 4-digit OTP')
      setLoading(false)
      return
    }

    const result = await register(userData)
    if (result.success) {
      if (onSuccess) onSuccess()
    } else {
      setError(result.message)
    }
    setLoading(false)
  }

  // ✅ Define handleBack inside the component
  const handleBack = () => {
    navigate('/home') // redirect to home
  }

  return (
    <form className="register-form" onSubmit={step === 'details' ? handleSendOtp : handleSubmit}>
      {error && <Alert type="error" message={error} />}

      {step === 'details' && (
        <>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={userData.name}
              onChange={handleChange}
              required
              placeholder="Enter your full name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={userData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={userData.phone}
              onChange={handleChange}
              required
              placeholder="Enter your phone number"
            />
          </div>
        </>
      )}

      {step === 'otp' && (
        <div className="form-group otp-group">
          <label>Enter OTP</label>
          <div className="otp-inputs">
            {otp.map((digit, i) => (
              <input
                key={i}
                type="text"
                maxLength="1"
                value={digit}
                onChange={(e) => handleOtpChange(e.target.value, i)}
              />
            ))}
          </div>
        </div>
      )}

      <Button type="submit" className="register-btn" disabled={loading}>
        {loading ? 'Please wait...' : step === 'details' ? 'Send OTP' : 'Create Account'}
      </Button>

      <div className="form-footer">
        <p>
          Already have an account?{' '}
          <button type="button" className="switch-btn" onClick={onSwitchToLogin}>
            Login
          </button>
        </p>
      </div>

      <div className="google-login">
        <button type="button" className="google-btn">
          <img src="/google-icon.png" alt="Google" className="google-icon" />
          Sign up with Google
        </button>
      </div>

      <div className="back-btn-wrapper">
        <button type="button" className="back-btn" onClick={handleBack}>
          ← Back
        </button>
      </div>
    </form>
  )
}

export default RegisterForm
