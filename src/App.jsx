import { BrowserRouter as Router } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { PartnerAuthProvider } from './context/PartnerAuthContext'
import { AdminAuthProvider } from './context/AdminAuthContext'
import { CartProvider } from './context/CartContext'
import { OrderProvider } from './context/OrderContext'
import { LocationProvider } from './context/LocationContext'
import { NotificationProvider } from './context/NotificationContext'
import AppRoutes from './routes/AppRoutes'
import './App.css'

function App() {
  return (
    <Router>
      <NotificationProvider>
        <AuthProvider>
          <PartnerAuthProvider>
            <AdminAuthProvider>
              <LocationProvider>
                <CartProvider>
                  <OrderProvider>
                    <AppRoutes />
                  </OrderProvider>
                </CartProvider>
              </LocationProvider>
            </AdminAuthProvider>
          </PartnerAuthProvider>
        </AuthProvider>
      </NotificationProvider>
    </Router>
  )
}

export default App