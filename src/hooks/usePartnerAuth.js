// src/hooks/usePartnerAuth.js
import { useContext } from 'react';
import { PartnerAuthContext } from '../context/PartnerAuthContext';

export const usePartnerAuth = () => {
  const context = useContext(PartnerAuthContext);
  
  if (!context) {
    throw new Error('usePartnerAuth must be used within a PartnerAuthProvider');
  }
  
  return context;
};