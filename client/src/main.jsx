// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import axios from 'axios'; 
import { AuthProvider } from './context/AuthContext.jsx'; 

// MUI Fonts (ensure you installed these: npm install @fontsource/roboto)
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

// --- Import all our pages ---
import HomePage from './pages/HomePage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import JobListPage from './pages/JobListPage.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import ApplyJobPage from './pages/ApplyJobPage.jsx';
import CandidateDashboard from './pages/CandidateDashboard.jsx';

// Set default base URL for axios
axios.defaults.baseURL = import.meta.env.VITE_API_URL || 'http://localhost:5001';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />, 
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/login', element: <LoginPage /> },
      { path: '/register', element: <RegisterPage /> },
      { path: '/jobs', element: <JobListPage /> },
      { path: '/admin', element: <AdminDashboard /> },
      { path: '/apply/:jobId', element: <ApplyJobPage /> },
      { path: '/dashboard/candidate', element: <CandidateDashboard /> }
    ]
  }
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* Wrap the RouterProvider with the AuthProvider */}
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </React.StrictMode>
);
