import { useNavigate } from 'react-router-dom'
import './LandingNavbar.css'

const LandingNavbar = () => {
  const navigate = useNavigate()

  return (
    <nav className="landing-navbar fixed w-full z-50 bg-white/95 backdrop-blur-md border-b border-orange-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center items-center h-16">
          <div 
            className="flex items-center cursor-pointer"
            onClick={() => navigate('/')}
          >
            <div className="flex items-center">
              <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-orange-500">
                FoodExpress
              </span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}



export default LandingNavbar