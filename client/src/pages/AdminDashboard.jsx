import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Paper,
  TextField,
  Button,
  Box,
  Alert,
  List,
  ListItem,
  ListItemText,
  Divider,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField as DialogTextField
} from '@mui/material';
import { useAuth } from '../context/AuthContext'; // Import useAuth
import { useNavigate } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL;

function AdminDashboard() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);
  
  // State for the LPA dialog
  const [open, setOpen] = useState(false);
  const [currentAppId, setCurrentAppId] = useState(null);
  const [lpa, setLpa] = useState('');

  const { title, description } = formData;
  const { user, token } = useAuth(); // Get user and token
  const navigate = useNavigate();

  // Redirect if not an admin
  useEffect(() => {
    // We need to check the user object *after* it has loaded
    if (user === null) {
      // If user is null (still loading or not logged in), check token
      if (!token) {
        navigate('/login');
      }
    } else if (user.role !== 'Admin') {
      navigate('/login'); // Redirect to login if loaded and not an Admin
    }
  }, [user, token, navigate]);

  // Fetch all applications
  const fetchApplications = async () => {
    try {
      const res = await fetch(`${API_URL}/api/applications`, {
        headers: {
          'x-auth-token': token, // Send the token
        },
      });
      const data = await res.json();
      if (res.ok) {
        setApplications(data);
      } else {
        setError(data.msg || 'Failed to fetch applications.');
      }
    } catch (err) {
      setError('Server error while fetching applications.');
    }
  };

  // Fetch applications on page load
  useEffect(() => {
    if (user && user.role === 'Admin' && token) {
      fetchApplications();
    }
  }, [user, token]); // Re-run when user or token changes

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // Handle Job Post submit
  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/api/jobs/create`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token, // Send the token for authorization
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      setLoading(false);

      if (res.ok) {
        setSuccess('Job posted successfully!');
        setFormData({ title: '', description: '' }); // Clear form
        // We can optionally refresh the job list if we display one here
      } else {
        setError(data.msg || 'Failed to post job. Please try again.');
      }
    } catch (err) {
      setLoading(false);
      setError('Server error. Please try again later.');
    }
  };
  
  // --- Application Status Update ---
  
  const handleOpenDialog = (appId) => {
    setCurrentAppId(appId);
    setOpen(true);
  };

  const handleCloseDialog = () => {
    setOpen(false);
    setCurrentAppId(null);
    setLpa('');
  };

  // Handle Accept or Reject
  const handleUpdateStatus = async (status) => {
    let finalLpa = lpa;
    if (status === 'Rejected') {
      finalLpa = 0; // Set LPA to 0 if rejected
    }

    if (status === 'Accepted' && (!finalLpa || finalLpa <= 0)) {
      alert('Please enter a valid LPA (e.g., 14).');
      return;
    }
    
    try {
      const res = await fetch(`${API_URL}/api/applications/update/${currentAppId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token,
        },
        body: JSON.stringify({ status, assignedLPA: finalLpa }),
      });
      
      const data = await res.json();
      if (res.ok) {
        setSuccess('Application updated successfully!');
        fetchApplications(); // Refresh the list
      } else {
        setError(data.msg || 'Failed to update application.');
      }
    } catch (err) {
      setError('Server error while updating application.');
    }
    
    handleCloseDialog();
  };

  // Show loading or redirecting message while checking auth
  if (!user) {
    return <Typography sx={{p: 4}}>Loading or redirecting...</Typography>;
  }

  return (
    <Container maxWidth="md">
      <Paper sx={{ mt: 4, p: 4, borderRadius: 2 }}>
        <Typography component="h1" variant="h4" gutterBottom>
          Admin Dashboard
        </Typography>
        
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

        {/* --- Create New Job Form --- */}
        <Box component="form" onSubmit={onSubmit} sx={{ mb: 6 }}>
          <Typography component="h2" variant="h5" gutterBottom>
            Post a New Job
          </Typography>
          <TextField
            label="Job Title"
            name="title"
            value={title}
            onChange={onChange}
            required
            fullWidth
            margin="normal"
            placeholder="e.g., Python Developer"
          />
          <TextField
            label="Job Description"
            name="description"
            value={description}
            onChange={onChange}
            required
            fullWidth
            multiline
            rows={4}
            margin="normal"
            placeholder="Describe the role, requirements, etc."
          />
          <Button
            type="submit"
            variant="contained"
            fullWidth
            disabled={loading}
            sx={{ mt: 2, py: 1.5 }}
          >
            {loading ? 'Posting...' : 'Post Job'}
          </Button>
        </Box>

        <Divider sx={{ my: 4 }} />

        {/* --- All Applications List --- */}
        <Typography component="h2" variant="h5" gutterBottom>
          All Candidate Applications
        </Typography>
        <List>
          {applications.length > 0 ? (
            applications.map((app) => (
              <React.Fragment key={app._id}>
                <ListItem alignItems="flex-start" sx={{ p: 2 }}>
                  <ListItemText
                    primary={
                      <Typography variant="h6">
                        {app.candidateId ? app.candidateId.name : 'Unknown User'} applied for {app.jobId ? app.jobId.title : 'Unknown Job'}
                      </Typography>
                    }
                    secondary={
                      <Box component="span" sx={{ display: 'block', mt: 1 }}>
                        <Typography component="span" variant="body2" color="text.primary">
                          Email: {app.candidateId ? app.candidateId.email : 'N/A'}
                        </Typography>
                        <br />
                        <Typography component="span" variant="body2" color="text.secondary">
                          Applied on: {new Date(app.createdAt).toLocaleDateString()}
                        </Typography>
                        <br />
                        {app.resumeUrl && (
                          <Button 
                            variant="outlined" 
                            size="small" 
                            href={app.resumeUrl} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            sx={{ mt: 1, mr: 1 }}
                          >
                            View Resume
                          </Button>
                        )}
                        {app.profilePhotoUrl && (
                          <Button 
                            variant="outlined" 
                            size="small" 
                            href={app.profilePhotoUrl} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            sx={{ mt: 1 }}
                          >
                            View Photo
                          </Button>
                        )}
                      </Box>
                    }
                  />
                  <Box sx={{ textAlign: 'right', minWidth: 120 }}>
                    <Chip 
                      label={app.status} 
                      color={app.status === 'Accepted' ? 'success' : app.status === 'Rejected' ? 'error' : 'warning'}
                      sx={{ mb: 1 }}
                    />
                    {app.status === 'Accepted' && (
                      <Typography variant="body2" color="success.main" sx={{ fontWeight: 'bold' }}>
                        {app.assignedLPA} LPA
                      </Typography>
                    )}
                    
                    {app.status === 'Pending' && (
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 1 }}>
                        <Button variant="contained" color="success" size="small" onClick={() => handleOpenDialog(app._id)}>
                          Accept
                        </Button>
                        <Button 
                          variant="contained" 
                          color="error" 
                          size="small" 
                          onClick={() => {
                            setCurrentAppId(app._id); // Set the app ID
                            handleUpdateStatus('Rejected'); // Call update directly
                          }}
                        >
                          Reject
                        </Button>
                      </Box>
                    )}
                  </Box>
                </ListItem>
                <Divider component="li" />
              </React.Fragment>
            ))
          ) : (
            <Typography sx={{ p: 2 }}>No applications submitted yet.</Typography>
          )}
        </List>
      </Paper>
      
      {/* LPA Assignment Dialog */}
      <Dialog open={open} onClose={handleCloseDialog}>
        <DialogTitle>Assign LPA</DialogTitle>
        <DialogContent>
          <DialogTextField
            autoFocus
            margin="dense"
            id="lpa"
            label="LPA (e.g., 14)"
            type="number"
            value={lpa}
            onChange={(e) => setLpa(e.target.value)}
            fullWidth
            variant="standard"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button onClick={() => handleUpdateStatus('Accepted')}>Confirm Acceptance</Button>
        </DialogActions>
      </Dialog>
      
    </Container>
  );
}

export default AdminDashboard;

