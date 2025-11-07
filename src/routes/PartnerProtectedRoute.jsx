// src/routes/PartnerProtectedRoute.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';
import { usePartnerAuth } from '../hooks/usePartnerAuth';
import Loader from '../components/common/Loader';

const PartnerProtectedRoute = ({ children }) => {
  const { partner, loading } = usePartnerAuth();

  if (loading) {
    return <Loader />;
  }

  return partner ? children : <Navigate to="/partner/login" replace />;
};

export default PartnerProtectedRoute;