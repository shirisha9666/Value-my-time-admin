import React, { createContext, useContext, useState, useEffect } from 'react';
import axiosInstance from '../api/axiosInstance';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkAuth = async () => {
            if (!token) {
                setLoading(false);
                return;
            }
            try {
                const storedUser = localStorage.getItem('user');
                if (storedUser) {
                    setUser(JSON.parse(storedUser));
                }
                // Optional: Verify token with backend
                // await axiosInstance.get('/users/me'); 
            } catch (error) {
                console.error('Auth check failed:', error);
                logout();
            } finally {
                setLoading(false);
            }
        };
        checkAuth();
    }, [token]);

    const login = async (email, password) => {
        try {
            const response = await axiosInstance.post('/users/login', { email, password });
            const { token: newToken, ...userData } = response.data;

            localStorage.setItem('token', newToken);
            localStorage.setItem('user', JSON.stringify(userData));

            setToken(newToken);
            setUser(userData);

            toast.success('Logged in successfully!');
            return true;
        } catch (error) {
            console.error('Login failed:', error);
            toast.error(error.response?.data?.message || 'Login failed');
            return false;
        }
    };

    const signup = async (formData) => {
        try {
            // Axios automatically handles Content-Type for FormData
            const response = await axiosInstance.post('/users/register', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data', // Use explicit content type for file upload safety
                }
            });
            const { token: newToken, ...userData } = response.data;

            localStorage.setItem('token', newToken);
            localStorage.setItem('user', JSON.stringify(userData));

            setToken(newToken);
            setUser(userData);

            toast.success('Registered successfully! Welcome email sent.');
            return true;
        } catch (error) {
            console.error('Signup failed:', error);
            toast.error(error.response?.data?.message || 'Registration failed');
            return false;
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setToken(null);
        setUser(null);
        toast.success('Logged out');
    };

    const forgotPassword = async (email) => {
        try {
            await axiosInstance.post('/users/forgotpassword', { email });
            toast.success('Password reset email sent');
            return true;
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to send reset email');
            return false;
        }
    }

    const resetPassword = async (resetToken, password) => {
        try {
            await axiosInstance.put(`/users/resetpassword/${resetToken}`, { password });
            toast.success('Password reset successful');
            return true;
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to reset password');
            return false;
        }
    }

    const value = {
        user,
        token,
        loading,
        login,
        signup,
        logout,
        forgotPassword,
        resetPassword
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
