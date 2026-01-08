import axios from 'axios';

/**
 * Central Axios Instance
 * - Token is attached ONLY when authenticate !== false
 * - Default: authenticated requests
 */

const axiosInstance = axios.create({
    baseURL: 'http://localhost:5000/api',
    //baseURL: "https://buymytime-api.onrender.com/api",
    headers: {
        'Content-Type': 'application/json',
    },
});

/**
 * Request Interceptor
 */
axiosInstance.interceptors.request.use(
    (config) => {
        // Default: authenticate = true
        const authenticate = config.authenticate !== false;

        if (authenticate) {
            const token = localStorage.getItem('token');
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        }

        return config;
    },
    (error) => Promise.reject(error)
);

/**
 * Response Interceptor (Global Error Handling)
 */
axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            console.warn('Unauthorized – token expired or invalid');

            // Optional auto-logout
            localStorage.removeItem('token');
            localStorage.removeItem('user');

            // Optional redirect
            // window.location.href = '/login';
        }

        return Promise.reject(error);
    }
);

export default axiosInstance;
