import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import LoginForm from '../../components/user/forms/LoginForm'
import RegisterForm from '../../components/user/forms/RegisterForm'
import './Login.css'

const Login = () => {
  const [isLogin, setIsLogin] = useState(true)
  const navigate = useNavigate()
  const location = useLocation()

  const from = location.state?.from?.pathname || '/home'

  const handleSuccess = () => {
    navigate(from, { replace: true })
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <h1>{isLogin ? 'Login' : 'Create Account'}</h1>
          <p>{isLogin ? 'Welcome back! Please enter your details.' : 'Join us today! Create your account to get started.'}</p>
        </div>

        {isLogin ? (
          <LoginForm 
            onSuccess={handleSuccess}
            onSwitchToRegister={() => setIsLogin(false)}
          />
        ) : (
          <RegisterForm 
            onSuccess={handleSuccess}
            onSwitchToLogin={() => setIsLogin(true)}
          />
        )}
      </div>
    </div>
  )
}

export default Login