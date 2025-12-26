import axios from 'axios';

// Create a centralized Axios instance
const axiosInstance = axios.create({
    baseURL: 'http://localhost:5000/api', // Should be in .env in production
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request Interceptor: Attach Token
axiosInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response Interceptor: Handle Global Errors (like 401)
axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        // Optional: Handle token expiration here if needed
        // if (error.response && error.response.status === 401) {
        //     localStorage.removeItem('token');
        //     localStorage.removeItem('user');
        //     window.location.href = '/login';
        // }
        return Promise.reject(error);
    }
);

export default axiosInstance;
