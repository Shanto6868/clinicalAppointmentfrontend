import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Utility functions for localStorage access (client-side only)
const getAuthToken = (): string | null => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('authToken');
};

const getUserRole = (): string | null => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('userRole');
};

const clearAuthData = (): void => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('authToken');
  localStorage.removeItem('userRole');
  localStorage.removeItem('userData');
};

// Request interceptor to add auth token to all requests
api.interceptors.request.use(
  (config) => {
    // Only add auth token on client-side
    if (typeof window !== 'undefined') {
      const token = getAuthToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      
      // Add role header if available
      const role = getUserRole();
      if (role) {
        config.headers['X-User-Role'] = role;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle common errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      // Server responded with error status
      const status = error.response.status;
      
      switch (status) {
        case 401:
          // Unauthorized - clear auth data and redirect to login
          console.error('Unauthorized access - redirecting to login');
          clearAuthData();
          if (typeof window !== 'undefined') {
            window.location.href = '/login';
          }
          break;
          
        case 403:
          console.error('Access forbidden - insufficient permissions');
          break;
          
        case 404:
          console.error('Resource not found');
          break;
          
        case 400:
          console.error('Bad request - check your input data');
          break;
          
        case 500:
          console.error('Server error - please try again later');
          break;
      }
    } else if (error.request) {
      // Request was made but no response received
      console.error('No response received from server - check your connection');
    } else {
      // Something else happened
      console.error('Request setup error:', error.message);
    }
    
    return Promise.reject(error);
  }
);

// Export utility functions separately if needed
export const authUtils = {
  getAuthToken,
  getUserRole,
  clearAuthData,
  isAuthenticated: () => !!getAuthToken(),
  setAuthData: (token: string, role: string, userData?: any) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('authToken', token);
      localStorage.setItem('userRole', role);
      if (userData) {
        localStorage.setItem('userData', JSON.stringify(userData));
      }
    }
  }
};

export default api;