import React, { createContext, useState, useEffect } from 'react';
import { partnerService } from '../services/restaurantPartnerService';

export const PartnerAuthContext = createContext();

export const PartnerAuthProvider = ({ children }) => {
  const [partner, setPartner] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    checkExistingAuth();
  }, []);

  const checkExistingAuth = () => {
    const token = localStorage.getItem('partnerToken');
    const partnerData = localStorage.getItem('partnerData');
    
    if (token && partnerData) {
      try {
        const parsedData = JSON.parse(partnerData);
        
        // Check if partner is approved
        if (parsedData.status === 'active') {
          setPartner(parsedData);
        } else {
          // If not approved, clear auth and show message
          localStorage.removeItem('partnerToken');
          localStorage.removeItem('partnerData');
          setError('Your account is pending admin approval. Please wait for approval.');
        }
      } catch (e) {
        console.error('Error parsing partner data:', e);
        localStorage.removeItem('partnerToken');
        localStorage.removeItem('partnerData');
      }
    }
    setLoading(false);
  };

  const login = async (credentials) => {
    try {
      setLoading(true);
      setError(null);
      const response = await partnerService.login(credentials);

      if (response.success) {
        // Check if partner is approved
        if (response.data.partner.status !== 'active') {
          setError('Your account is not yet approved by admin. Please wait for approval.');
          return { 
            success: false, 
            message: 'Account pending approval. Please wait for admin approval.' 
          };
        }

        setPartner(response.data.partner);
        localStorage.setItem('partnerToken', response.data.token);
        localStorage.setItem('partnerData', JSON.stringify(response.data.partner));
        return { success: true };
      } else {
        setError(response.message);
        return { success: false, message: response.message };
      }
    } catch (err) {
      const errorMessage = err.message || 'Login failed. Please try again.';
      setError(errorMessage);
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const register = async (data) => {
    try {
      setLoading(true);
      setError(null);
      const response = await partnerService.register(data);

      if (response.success) {
        // Set partner data but don't allow dashboard access until approved
        const newPartner = { 
          ...response.data.partner, 
          status: 'pending', // Ensure status is pending
          registrationDate: new Date().toISOString()
        };
        
        setPartner(newPartner);
        localStorage.setItem('partnerToken', response.data.token);
        localStorage.setItem('partnerData', JSON.stringify(newPartner));
        
        return { 
          success: true, 
          message: 'Registration successful! Your account is pending admin approval. You will receive an email once approved.',
          requiresApproval: true
        };
      } else {
        setError(response.message);
        return { success: false, message: response.message };
      }
    } catch (err) {
      const errorMessage = err.message || 'Registration failed. Please try again.';
      setError(errorMessage);
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setPartner(null);
    setError(null);
    localStorage.removeItem('partnerToken');
    localStorage.removeItem('partnerData');
    window.location.href = '/partner/login';
  };

  const updateProfile = async (data) => {
    try {
      const response = await partnerService.updateProfile(partner.id, data);

      if (response.success) {
        const updatedPartner = { ...partner, ...response.data };
        setPartner(updatedPartner);
        localStorage.setItem('partnerData', JSON.stringify(updatedPartner));
        return { success: true };
      } else {
        return { success: false, message: response.message };
      }
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  const checkApprovalStatus = async () => {
    if (!partner) return false;
    
    try {
      const response = await partnerService.getProfile(partner.id);
      if (response.success && response.data.status === 'active') {
        // Update local storage and state if approved
        const approvedPartner = { ...partner, status: 'active' };
        setPartner(approvedPartner);
        localStorage.setItem('partnerData', JSON.stringify(approvedPartner));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error checking approval status:', error);
      return false;
    }
  };

  const value = {
    partner,
    loading,
    error,
    login,
    register,
    logout,
    updateProfile,
    checkApprovalStatus,
    clearError: () => setError(null)
  };

  return (
    <PartnerAuthContext.Provider value={value}>
      {children}
    </PartnerAuthContext.Provider>
  );
};