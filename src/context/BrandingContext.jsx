import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import axiosInstance from '../api/axiosInstance';
import { useAuth } from './AuthContext';

const BrandingContext = createContext(null);

export const useBranding = () => useContext(BrandingContext);

export const BrandingProvider = ({ children }) => {
  const { token } = useAuth();
  const [branding, setBranding] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBranding = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axiosInstance.get('/admin/settings/app');
      const data = res.data?.data || res.data;
      setBranding(data);
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to load branding');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (token) {
      fetchBranding();
    } else {
      setBranding(null);
      setLoading(false);
    }
  }, [token, fetchBranding]);

  const updateBranding = (data) => {
    setBranding(data);
  };

  const refreshBranding = () => {
    fetchBranding();
  };

  const value = {
    branding,
    loading,
    error,
    updateBranding,
    refreshBranding,
    appLogoUrl: branding?.AppLogo?.url || null,
    headerLogoUrl: branding?.headerLogo?.url || null,
  };

  return (
    <BrandingContext.Provider value={value}>
      {children}
    </BrandingContext.Provider>
  );
};
