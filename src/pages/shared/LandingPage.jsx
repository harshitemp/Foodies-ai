import { useNavigate } from 'react-router-dom'
import LandingNavbar from '../../components/landing/LandingNavbar'
import './LandingPage.css'

const LandingPage = () => {
  const navigate = useNavigate()

  const portalCards = [
    {
      title: 'User Portal',
      description: 'Order food from your favorite restaurants',
      icon: UserPortalIcon,
      route: '/home',
      gradient: 'from-pink-100 to-pink-50',
    },
    {
      title: 'Restaurant Partner',
      description: 'Manage your restaurant and orders',
      icon: RestaurantPartnerIcon,
      route: '/partner/login',
      gradient: 'from-orange-100 to-orange-50',
    },
    {
      title: 'Admin Portal',
      description: 'Manage the entire platform',
      icon: AdminPortalIcon,
      route: '/admin/login',
      gradient: 'from-blue-100 to-blue-50',
    },
  ]

  return (
    <div className="landing-page min-h-screen bg-white relative overflow-hidden">
      <LandingNavbar />

      {/* Hero Section */}
      <section className="hero-section relative z-10 flex flex-col items-center justify-center text-center py-32 px-4">
        {/* Background with floating food + curved lines */}
        <div className="food-background absolute inset-0 overflow-hidden pointer-events-none">
          {/* Pink curved lines */}
          <svg
            className="absolute top-0 left-0 w-full h-full"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <path
              d="M0,300 C400,150 800,450 1200,250"
              stroke="#f9b5c1"
              strokeWidth="2"
              fill="transparent"
            />
            <path
              d="M0,500 C500,350 900,550 1400,400"
              stroke="#fcd5dc"
              strokeWidth="2"
              fill="transparent"
            />
          </svg>

         {/* Floating Food */}
          <img src="https://b.zmtcdn.com/data/o2_assets/110a09a9d81f0e5305041c1b507d0f391743058910.png" alt="burger" className="floating-food drift1 w-52" />
          <img src="https://b.zmtcdn.com/data/o2_assets/b4f62434088b0ddfa9b370991f58ca601743060218.png" alt="momo" className="floating-food drift2 w-48" />
          <img src="https://b.zmtcdn.com/data/o2_assets/316495f4ba2a9c9d9aa97fed9fe61cf71743059024.png" alt="pizza" className="floating-food drift3 w-56" />
          <img src="https://b.zmtcdn.com/data/o2_assets/9ef1cc6ecf1d92798507ffad71e9492d1742892584.png" alt="tomato" className="floating-food drift4 w-16" />
          <img src="https://b.zmtcdn.com/data/o2_assets/70b50e1a48a82437bfa2bed925b862701742892555.png" alt="leaf" className="floating-food drift5 w-10" />
        </div>
        {/* Centered Hero Content */}
        <div className="relative z-10 max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-red-500 mb-6 leading-tight">
            Better food for <br /> more people
          </h1>
          <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed">
            For over a decade, we’ve enabled our customers to discover new tastes, delivered right
            to their doorstep
          </p>
        </div>
      </section>

      {/* Portals Section */}
      <section className="portals-section relative z-10 py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-red-50 to-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Explore Our Portals</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {portalCards.map((portal, index) => {
              const IconComponent = portal.icon
              return (
                <div
                  key={index}
                  className={`portal-card bg-gradient-to-b ${portal.gradient} rounded-2xl shadow-lg border border-gray-100 p-8 cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl`}
                  onClick={() => navigate(portal.route)}
                >
                  <div className="flex justify-center mb-6">
                    <IconComponent />
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-3 text-center">
                    {portal.title}
                  </h3>
                  <p className="text-gray-600 mb-6 text-center text-sm leading-relaxed">
                    {portal.description}
                  </p>
                  <div className="text-red-600 font-medium text-center flex items-center justify-center space-x-1 hover:underline">
                    <span>Check it out</span>
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                    </svg>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <footer className="bg-black text-white py-8 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2024 FoodExpress. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

/* ---- SVG ICONS ---- */
const UserPortalIcon = () => (
  <svg className="w-16 h-16 text-red-500" viewBox="0 0 64 64" fill="currentColor">
    <path d="M32 32c8.836 0 16-7.164 16-16S40.836 0 32 0 16 7.164 16 16s7.164 16 16 16zm0 8c-10.576 0-32 5.304-32 16v8h64v-8c0-10.696-21.424-16-32-16z" />
  </svg>
)

const RestaurantPartnerIcon = () => (
  <svg className="w-16 h-16 text-red-500" viewBox="0 0 64 64" fill="currentColor">
    <path d="M56 8H8c-2.2 0-4 1.8-4 4v40c0 2.2 1.8 4 4 4h48c2.2 0 4-1.8 4-4V12c0-2.2-1.8-4-4-4zm-4 40H12V20h40v28zm0-32H12v-4h40v4z" />
    <path d="M20 28h24v4H20zm0 8h24v4H20zm0 8h16v4H20z" />
  </svg>
)

const AdminPortalIcon = () => (
  <svg className="w-16 h-16 text-red-500" viewBox="0 0 64 64" fill="currentColor">
    <path d="M32 0L0 16v16h64V16L32 0zm0 9.5L54.4 20H9.6L32 9.5zM4 28v20h8V28H4zm12 0v20h32V28H16zm40 0v20h8V28h-8z" />
    <path d="M24 36h16v4H24zm0 8h16v4H24z" />
  </svg>
)

export default LandingPage
