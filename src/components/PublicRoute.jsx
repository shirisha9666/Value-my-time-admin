import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PublicRoute = ({ children }) => {
    const { token, loading } = useAuth();

    if (loading) {
        return <div className="flex h-screen items-center justify-center bg-gray-50 text-gray-400">Loading...</div>;
    }

    if (token) {
        // If already logged in, redirect to dashboard
        return <Navigate to="/" replace />;
    }

    return children;
};

export default PublicRoute;
