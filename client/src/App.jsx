// client/src/App.jsx

import React from 'react';
import { Outlet, Link as RouterLink, useNavigate } from 'react-router-dom';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Button, 
  Box, 
  CssBaseline, 
  Container 
} from '@mui/material';
import BusinessIcon from '@mui/icons-material/Business';
import { useAuth } from './context/AuthContext'; // 1. Import useAuth

function App() {
  // 2. Get user and logout function from the context
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // 3. Create a logout handler
  const handleLogout = () => {
    logout(); // This clears the token from local storage
    navigate('/login'); // Redirect to the login page
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: '#f4f6f8' }}>
      <CssBaseline />
      
      {/* --- Navigation Bar --- */}
      <AppBar position="static" color="primary" elevation={2}>
        <Toolbar>
          <BusinessIcon sx={{ mr: 1, color: 'white' }} />
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            <RouterLink to="/" style={{ textDecoration: 'none', color: 'white' }}>
              Tanmayi Company
            </RouterLink>
          </Typography>
          
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button component={RouterLink} to="/jobs" color="inherit">Jobs</Button>
            
            {/* 4. Use a ternary operator to show the correct buttons */}
            {user ? (
              // --- If user IS logged in ---
              <>
                {user.role === 'Admin' && (
                  <Button component={RouterLink} to="/admin" color="inherit">
                    Admin Dashboard
                  </Button>
                )}
                {user.role === 'Candidate' && (
                  <Button component={RouterLink} to="/dashboard/candidate" color="inherit">
                    My Applications
                  </Button>
                )}
                <Button onClick={handleLogout} variant="outlined" color="inherit">
                  Logout
                </Button>
              </>
            ) : (
              // --- If user IS NOT logged in ---
              <>
                <Button component={RouterLink} to="/login" variant="outlined" color="inherit">Login</Button>
                <Button component={RouterLink} to="/register" variant="contained" sx={{ bgcolor: '#ffb300', '&:hover': { bgcolor: '#ff8f00' } }}>Register</Button>
              </>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      {/* --- Main Content Area --- */}
      <Container maxWidth="lg" component="main" sx={{ pt: 4, pb: 4, flexGrow: 1 }}>
        <Outlet />
      </Container>

      {/* --- Footer --- */}
      <Box 
        component="footer" 
        sx={{ bgcolor: 'primary.main', color: 'white', py: 3 }}
      >
        <Typography variant="body2" color="inherit" align="center">
          &copy; {new Date().getFullYear()} Tanmayi Company. Built for the future.
        </Typography>
      </Box>
    </Box>
  );
}

export default App;
