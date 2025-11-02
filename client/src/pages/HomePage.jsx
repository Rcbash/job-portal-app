// client/src/pages/HomePage.jsx
import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Container, Typography } from '@mui/material';

function HomePage() {
  return (
    <Box
      sx={{
        pt: 8,
        pb: 6,
        bgcolor: 'background.paper',
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2940&auto=format&fit=crop)`, 
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: 'white',
        borderRadius: 2, 
        boxShadow: 3
      }}
    >
      <Container maxWidth="sm">
        <Typography
          component="h1"
          variant="h2"
          align="center"
          color="inherit"
          gutterBottom
          sx={{ fontWeight: 700 }}
        >
          Find your future at Tanmayi Company
        </Typography>
        <Typography variant="h5" align="center" color="inherit" paragraph>
          A global leader in innovation. We are hiring Software Engineers, Python Developers, and Data Scientists. Apply today.
        </Typography>
        
        <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center', gap: 2 }}>
          <Button 
            component={RouterLink} 
            to="/jobs" 
            variant="contained" 
            color="secondary" 
            size="large"
          >
            View Job Openings
          </Button>
          <Button 
            component={RouterLink} 
            to="/register" 
            variant="outlined" 
            color="inherit" 
            size="large"
            sx={{ borderColor: 'white', color: 'white' }}
          >
            Apply Now
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

export default HomePage;
