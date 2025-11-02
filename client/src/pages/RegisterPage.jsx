// client/src/pages/RegisterPage.jsx
import React, { useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx'; 
import { 
  Container, 
  Box, 
  Typography, 
  TextField, 
  Button, 
  Grid, 
  Link,
  Paper,
  Alert 
} from '@mui/material';

function RegisterPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  
  const [localError, setLocalError] = useState(null);
  
  const { name, email, password } = formData;
  const navigate = useNavigate();
  const { register, error, loading } = useAuth(); 

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setLocalError(null);
    
    try {
        await register(name, email, password);
        // Using window.alert for a clear success message before redirect
        window.alert('Registration successful! Please log in.'); 
        navigate('/login'); 
        
    } catch (err) {
        // Show the error returned from the backend/context
        setLocalError(err.message || 'Registration failed due to server error.');
    }
  };

  return (
    <Container component="main" maxWidth="xs">
      <Paper elevation={6} sx={{ marginTop: 8, padding: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', borderRadius: 2 }}>
        <Typography component="h1" variant="h5" sx={{ fontWeight: 'bold' }}>
          Create your account
        </Typography>
        
        {/* Display Global or Local Errors */}
        {(error || localError) && (
            <Alert severity="error" sx={{ width: '100%', mt: 2 }}>
                {error || localError}
            </Alert>
        )}
        
        <Box component="form" onSubmit={onSubmit} noValidate sx={{ mt: 3 }}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                name="name"
                value={name}
                onChange={onChange}
                required
                fullWidth
                id="name"
                label="Full Name"
                autoFocus
                disabled={loading}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                id="email"
                label="Email Address"
                name="email"
                value={email}
                onChange={onChange}
                autoComplete="email"
                disabled={loading}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                name="password"
                value={password}
                onChange={onChange}
                label="Password"
                type="password"
                id="password"
                autoComplete="new-password"
                disabled={loading}
              />
            </Grid>
          </Grid>
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2, py: 1.5 }}
            disabled={loading}
          >
            {loading ? 'Signing Up...' : 'Sign Up'}
          </Button>
          <Link component={RouterLink} to="/login" variant="body2">
            Already have an account? Sign in
          </Link>
        </Box>
      </Paper>
    </Container>
  );
}

export default RegisterPage;
