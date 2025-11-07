// src/AppRoutes.jsx
import React, { useState } from "react"; 
import { Routes, Route } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { usePartnerAuth } from '../hooks/usePartnerAuth'
import { useAdminAuth } from '../context/AdminAuthContext'
import LandingPage from '../pages/shared/LandingPage'
import Home from '../pages/user/Home'
import Restaurants from '../pages/user/Restaurants'
import RestaurantDetail from '../pages/user/RestaurantDetail'
import Cart from '../pages/user/Cart'
import Checkout from '../pages/user/Checkout'
import Orders from '../pages/user/Orders'
import OrderTracking from '../pages/user/OrderTracking'
import Profile from '../pages/user/Profile'
import Login from '../pages/user/Login'
import Register from '../pages/user/Register'
import PartnerLogin from '../pages/partner/PartnerLogin'
import PartnerRegister from '../pages/partner/PartnerRegister'
import RestaurantPartnerDashboard from '../pages/partner/RestaurantPartnerDashboard'
import MenuManagement from '../components/partner/MenuManagement'
import Analytics from '../components/partner/Analytics'
import Reviews from '../components/partner/Reviews'
import Settings from '../components/partner/Settings'
import AdminLogin from '../pages/admin/AdminLogin'
import NotFound from '../pages/shared/NotFound'
import ProtectedRoute from './ProtectedRoute'
import PartnerProtectedRoute from './PartnerProtectedRoute'
import AdminProtectedRoute from './AdminProtectedRoute'
import Layout from '../components/user/layout/Layout'
import PartnerLayout from '../components/partner/layout/PartnerLayout'
import AdminLayout from '../components/admin/layout/AdminLayout'

// Import admin components directly
import AdminDashboard from '../pages/admin/AdminDashboard';
import AnalyticsDashboard from '../components/admin/AnalyticsDashboard'
import RestaurantManagement from '../components/admin/RestaurantManagement'
import UserManagement from '../components/admin/UserManagement'
import OrderManagement from '../components/admin/OrderManagement'
import SystemSettings from '../components/admin/SystemSettings'

// Portal-specific 404 components
const UserPortalNotFound = () => (
  <Layout>
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">404 - Page Not Found</h1>
        <p className="text-gray-600 mb-8">The page you're looking for doesn't exist in the User Portal.</p>
        <a href="/home" className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600">
          Go to Home
        </a>
      </div>
    </div>
  </Layout>
)

const PartnerPortalNotFound = () => (
  <PartnerLayout>
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">404 - Page Not Found</h1>
        <p className="text-gray-600 mb-8">The page you're looking for doesn't exist in the Partner Portal.</p>
        <a href="/partner/dashboard" className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600">
          Go to Dashboard
        </a>
      </div>
    </div>
  </PartnerLayout>
)

const AdminPortalNotFound = () => (
  <AdminLayout>
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">404 - Page Not Found</h1>
        <p className="text-gray-600 mb-8">The page you're looking for doesn't exist in the Admin Portal.</p>
        <a href="/admin/dashboard" className="bg-indigo-500 text-white px-6 py-3 rounded-lg hover:bg-indigo-600">
          Go to Dashboard
        </a>
      </div>
    </div>
  </AdminLayout>
)

// Custom 404 handler that detects current portal
const PortalAwareNotFound = () => {
  const { user } = useAuth()
  const { partner } = usePartnerAuth()
  const { admin } = useAdminAuth()

  if (user) return <UserPortalNotFound />
  if (partner) return <PartnerPortalNotFound />
  if (admin) return <AdminPortalNotFound />
  
  return <NotFound />
}



const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      {/* User Routes */}
      <Route path="/home" element={<Layout><Home /></Layout>} />
      <Route path="/restaurants" element={<Layout><Restaurants /></Layout>} />
      <Route path="/restaurant/:id" element={<Layout><RestaurantDetail /></Layout>} />
      <Route path="/cart" element={<Layout><Cart /></Layout>} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected User Routes */}
      <Route
        path="/checkout"
        element={
          <ProtectedRoute>
            <Layout>
              <Checkout />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/orders"
        element={
          <ProtectedRoute>
            <Layout>
              <Orders />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/order/:id"
        element={
          <ProtectedRoute>
            <Layout>
              <OrderTracking />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Layout>
              <Profile />
            </Layout>
          </ProtectedRoute>
        }
      />

      {/* Partner Routes */}
      <Route path="/partner/login" element={<PartnerLogin />} />
      <Route path="/partner/register" element={<PartnerRegister />} />
      
      {/* Protected Partner Routes */}
      <Route
        path="/partner/dashboard"
        element={
          <PartnerProtectedRoute>
            <PartnerLayout>
              <RestaurantPartnerDashboard />
            </PartnerLayout>
          </PartnerProtectedRoute>
        }
      />
      <Route
        path="/partner/menu"
        element={
          <PartnerProtectedRoute>
            <PartnerLayout>
              <MenuManagement />
            </PartnerLayout>
          </PartnerProtectedRoute>
        }
      />
      <Route
        path="/partner/analytics"
        element={
          <PartnerProtectedRoute>
            <PartnerLayout>
              <Analytics />
            </PartnerLayout>
          </PartnerProtectedRoute>
        }
      />
      <Route
        path="/partner/reviews"
        element={
          <PartnerProtectedRoute>
            <PartnerLayout>
              <Reviews />
            </PartnerLayout>
          </PartnerProtectedRoute>
        }
      />
      <Route
        path="/partner/settings"
        element={
          <PartnerProtectedRoute>
            <PartnerLayout>
              <Settings />
            </PartnerLayout>
          </PartnerProtectedRoute>
        }
      />
      <Route
        path="/partner/*"
        element={
          <PartnerProtectedRoute>
            <PartnerLayout>
              <PartnerPortalNotFound />
            </PartnerLayout>
          </PartnerProtectedRoute>
        }
      />

      {/* Admin Routes */}
      <Route path="/admin/login" element={<AdminLogin />} />
      
      {/* Protected Admin Routes - Using components directly */}
      <Route
  path="/admin/dashboard"
  element={
    <AdminProtectedRoute>
      <AdminLayout>
        <AdminDashboard />
      </AdminLayout>
    </AdminProtectedRoute>
  }
/>
      <Route
        path="/admin/restaurants"
        element={
          <AdminProtectedRoute>
            <AdminLayout>
              <RestaurantManagement />
            </AdminLayout>
          </AdminProtectedRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <AdminProtectedRoute>
            <AdminLayout>
              <UserManagement />
            </AdminLayout>
          </AdminProtectedRoute>
        }
      />
      <Route
        path="/admin/orders"
        element={
          <AdminProtectedRoute>
            <AdminLayout>
              <OrderManagement />
            </AdminLayout>
          </AdminProtectedRoute>
        }
      />
      <Route
        path="/admin/analytics"
        element={
          <AdminProtectedRoute>
            <AdminLayout>
              <AnalyticsDashboard />
            </AdminLayout>
          </AdminProtectedRoute>
        }
      />
      <Route
        path="/admin/settings"
        element={
          <AdminProtectedRoute>
            <AdminLayout>
              <SystemSettings />
            </AdminLayout>
          </AdminProtectedRoute>
        }
      />
      <Route
        path="/admin/*"
        element={
          <AdminProtectedRoute>
            <AdminLayout>
              <AdminPortalNotFound />
            </AdminLayout>
          </AdminProtectedRoute>
        }
      />

      {/* Global 404 for non-authenticated users */}
      <Route path="*" element={<PortalAwareNotFound />} />
    </Routes>
  )
}

export default AppRoutes