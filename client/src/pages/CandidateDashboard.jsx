// client/src/pages/CandidateDashboard.jsx

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Paper,
  Box,
  CircularProgress,
  List,
  ListItem,
  ListItemText,
  Divider,
  Chip,
  Alert
} from '@mui/material';
import { useAuth } from '../context/AuthContext'; // Import useAuth

const API_URL = import.meta.env.VITE_API_URL;

function CandidateDashboard() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const { user, token } = useAuth(); // Get user and token
  const navigate = useNavigate();

  // --- 1. Redirect if not a Candidate ---
  useEffect(() => {
    if (user === null) {
      // If user is null (still loading or not logged in), check token
      if (!token) {
         navigate('/login');
      }
    } else if (user.role !== 'Candidate') {
      navigate('/login'); // Redirect to login if loaded and not a Candidate
    }
  }, [user, token, navigate]);

  // --- 2. Fetch real application data ---
  useEffect(() => {
    const fetchMyApplications = async () => {
      // Don't fetch if we know we're not a candidate
      if (!token || (user && user.role !== 'Candidate')) {
        setLoading(false);
        return; 
      }

      setLoading(true);
      setError('');
      try {
        const res = await fetch(`${API_URL}/api/applications/my`, {
          headers: {
            'x-auth-token': token, // Send the token
          },
        });
        
        const data = await res.json();
        
        if (res.ok) {
          setApplications(data);
        } else {
          setError(data.msg || 'Failed to fetch your applications.');
        }
      } catch (err) {
        setError('Server error while fetching applications.');
      }
      setLoading(false);
    };

    // Only run the fetch if we have a token
    if (token) {
        fetchMyApplications();
    }
  }, [token, user]); // Re-run when token or user object changes

  // Helper to format the status with colors
  const getStatusColor = (status) => {
    switch (status) {
      case 'Accepted':
        return 'success';
      case 'Rejected':
        return 'error';
      default:
        return 'warning';
    }
  };

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ textAlign: 'center', p: 4 }}>
        <CircularProgress />
        <Typography sx={{ mt: 2 }}>Loading your applications...</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="md">
      <Paper sx={{ mt: 4, p: 4, borderRadius: 2 }}>
        <Typography component="h1" variant="h4" gutterBottom>
          My Applications
        </Typography>

        {error && <Alert severity="error" sx={{ my: 2 }}>{error}</Alert>}

        {!error && (
          <List>
            {applications.length > 0 ? (
              applications.map((app, index) => (
                <React.Fragment key={app._id}>
                  <ListItem alignItems="flex-start" sx={{ p: 2 }}>
                    <ListItemText
                      primary={
                        <Typography variant="h6" color="primary.main">
                          {/* Safely check if jobId exists before accessing title */}
                          {app.jobId ? app.jobId.title : 'Deleted Job'}
                        </Typography>
                      }
                      secondary={
                        <>
                          <Typography component="span" variant="body2" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                            {app.jobId ? app.jobId.description : 'Job description not available.'}
                          </Typography>
                          <Typography component="span" variant="body2" color="text.primary" sx={{ mt: 2, display: 'block' }}>
                            Applied on: {new Date(app.createdAt).toLocaleDateString()}
                          </Typography>
                        </>
                      }
                    />
                    <Box sx={{ textAlign: 'right', minWidth: 120 }}>
                      <Chip 
                        label={app.status} 
                        color={getStatusColor(app.status)}
                        sx={{ mb: 1 }}
                      />
                      {app.status === 'Accepted' && (
                        <Typography variant="body2" color="success.main" sx={{ fontWeight: 'bold' }}>
                          Offer: {app.assignedLPA} LPA
                        </Typography>
                      )}
                    </Box>
                  </ListItem>
                  {index < applications.length - 1 && <Divider component="li" />}
                </React.Fragment>
              ))
            ) : (
              <Typography align="center" sx={{ p: 4, color: 'text.secondary' }}>
                You have not applied to any jobs yet.
              </Typography>
            )}
          </List>
        )}
      </Paper>
    </Container>
  );
}

export default CandidateDashboard;