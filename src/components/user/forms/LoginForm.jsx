import { useState } from 'react'
import { useAuth } from "../../../context/AuthContext"
import { useNavigate } from 'react-router-dom'
import Button from '../../common/Button'
import Alert from '../../common/Alert'
import './LoginForm.css'

const LoginForm = ({ onSuccess, onSwitchToRegister, onBack }) => {
  const navigate = useNavigate() 
  const [step, setStep] = useState('email')
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState(['', '', '', ''])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()

  const handleSendOtp = (e) => {
    e.preventDefault()
    if (!email) {
      setError('Please enter your email')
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
  const handleBack = () => {
    navigate('/home') // <-- redirect to home page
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

    const result = await login({ email, otp: otpCode })
    if (result.success) {
      if (onSuccess) onSuccess()
    } else {
      setError(result.message)
    }
    setLoading(false)
  }

  return (
    <form className="login-form" onSubmit={step === 'email' ? handleSendOtp : handleSubmit}>
      {error && <Alert type="error" message={error} />}

      {step === 'email' && (
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="Enter your email"
          />
        </div>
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

      <Button type="submit" className="login-btn" disabled={loading}>
        {loading ? 'Please wait...' : step === 'email' ? 'Send OTP' : 'Login'}
      </Button>

      <div className="form-footer">
        <p>
          Don't have an account?{' '}
          <button type="button" className="switch-btn" onClick={onSwitchToRegister}>
            Sign up
          </button>
        </p>
      </div>

      {/* Google Sign in */}
      <div className="google-login">
        <button type="button" className="google-btn">
          <img
            src="/google-icon.png"
            alt="Google"
            className="google-icon"
          />
          Continue with Google
        </button>
      </div>

      {/* Back button */}
      <div className="back-btn-wrapper">
        <button type="button" className="back-btn" onClick={handleBack}>
          ← Back
        </button>
      </div>
    </form>
  )
}

export default LoginForm
