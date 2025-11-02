// client/src/context/AuthContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

// The API URL is set globally in main.jsx, but we keep this for consistency
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';

// 1. Create the Context object
export const AuthContext = createContext();

// Custom hook for easier access to the context
export const useAuth = () => useContext(AuthContext);

// 2. Create the Provider Component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // Stores user { id, role }
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('token'));
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // Set the global Authorization header for Axios
  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['x-auth-token'] = token;
      localStorage.setItem('token', token);
      
      // Decode the role from the token for instant state update
      try {
        // This is a simple, client-side token decode (non-secure but works for our state)
        const payload = JSON.parse(atob(token.split('.')[1]));
        setUser(payload.user);
        setIsAuthenticated(true);
      } catch (e) {
        // If token is invalid (e.g., tampered with), log out
        logout();
      }
    } else {
      delete axios.defaults.headers.common['x-auth-token'];
      localStorage.removeItem('token');
      setIsAuthenticated(false);
      setUser(null);
    }
  }, [token]);


  // Login function
  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.post(`/api/auth/login`, { email, password });
      
      setToken(res.data.token);
      
      return res.data.role; // Role is returned for navigation

    } catch (err) {
      const msg = err.response?.data || 'Login failed';
      setError(msg);
      logout();
      // Throw error so the calling component can catch it (Login page)
      throw new Error(msg); 
    } finally {
      setLoading(false);
    }
  };

  // Register function
  const register = async (name, email, password) => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.post(`/api/auth/register`, { name, email, password });
      setLoading(false);
      return res.data; 

    } catch (err) {
      const msg = err.response?.data || 'Registration failed';
      setError(msg);
      setLoading(false);
      throw new Error(msg);
    }
  };

  // Logout function
  const logout = () => {
    setToken(null);
    setUser(null);
  };

  const contextValue = {
    user,
    isAuthenticated,
    token,
    error,
    loading,
    login,
    register,
    logout,
    isAdmin: user && user.role === 'Admin',
    isCandidate: user && user.role === 'Candidate'
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};
