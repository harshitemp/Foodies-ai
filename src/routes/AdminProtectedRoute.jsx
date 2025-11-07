// src/routes/AdminProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import useAdminAuth from "../hooks/useAdminAuth"; // ✅ default import
import Loader from "../components/common/Loader";

const AdminProtectedRoute = ({ children }) => {
  const { admin, loading } = useAdminAuth();

  if (loading) {
    return <Loader />;
  }

  return admin ? children : <Navigate to="/admin/login" replace />;
};

export default AdminProtectedRoute;
