// client/src/App.jsx
import React from 'react';
import { Outlet, Link as RouterLink } from 'react-router-dom';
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

function App() {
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
            <Button component={RouterLink} to="/login" variant="outlined" color="inherit">Login</Button>
            <Button component={RouterLink} to="/register" variant="contained" sx={{ bgcolor: '#ffb300', '&:hover': { bgcolor: '#ff8f00' } }}>Register</Button>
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

