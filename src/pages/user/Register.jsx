import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import RegisterForm from '../../components/user/forms/RegisterForm'

import './Register.css'

const Register = () => {
  const [isLogin, setIsLogin] = useState(false)
  const navigate = useNavigate()

  const handleSuccess = () => {
    navigate('/')
  }

  return (
    <div className="register-page">
      <div className="register-container">
        <div className="register-header">
          <h1>Create Account</h1>
          <p>Join us today! Create your account to get started.</p>
        </div>

        <RegisterForm 
          onSuccess={handleSuccess}
          onSwitchToLogin={() => navigate('/login')}
        />
      </div>
    </div>
  )
}

export default Register