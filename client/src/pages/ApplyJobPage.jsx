import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Paper,
  Box,
  Button,
  Alert,
  CircularProgress
} from '@mui/material';
import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL;

function ApplyJobPage() {
  const [resume, setResume] = useState(null);
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { jobId } = useParams(); // Gets the job's ID from the URL
  const { user, token } = useAuth(); // Get user info and token
  const navigate = useNavigate(); // To redirect after applying

  // Redirect if not a Candidate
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

  const onResumeChange = (e) => {
    setResume(e.target.files[0]);
  };

  const onPhotoChange = (e) => {
    setProfilePhoto(e.target.files[0]);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    if (!resume) {
      setError('A resume file (PDF, DOCX, etc.) is required.');
      return;
    }

    setLoading(true);

    // FormData is required for sending files
    const formData = new FormData();
    formData.append('resume', resume);
    if (profilePhoto) {
      formData.append('profilePhoto', profilePhoto);
    }
    
    try {
      const res = await fetch(`${API_URL}/api/applications/apply/${jobId}`, {
        method: 'POST',
        headers: {
          'x-auth-token': token, // Send the auth token
          // 'Content-Type' is NOT set here; 'multipart/form-data' is set automatically by browser
        },
        body: formData, // Send the form data
      });
      
      const data = await res.json();
      setLoading(false);

      if (res.ok) {
        setSuccess('Application submitted successfully! Redirecting...');
        setTimeout(() => {
          navigate('/dashboard/candidate'); // Redirect to candidate dashboard
        }, 2000);
      } else {
        setError(data.msg || 'Application failed. You may have already applied for this job.');
      }
      
    } catch (err) {
      setLoading(false);
      setError('Server error. Please try again later.');
    }
  };
  
  // Show loading or redirecting message while checking auth
  if (!user) {
    return <Typography sx={{p: 4}}>Loading or redirecting...</Typography>;
  }

  return (
    <Container maxWidth="sm">
      <Paper sx={{ mt: 4, p: 4, borderRadius: 2 }}>
        <Typography component="h1" variant="h4" gutterBottom align="center">
          Apply for Job
        </Typography>
        <Typography align="center" color="text.secondary" sx={{ mb: 2 }}>
          (Job ID: {jobId})
        </Typography>

        <Box component="form" onSubmit={onSubmit} sx={{ mt: 3 }}>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

          {/* Resume Upload */}
          <Box sx={{ mb: 3 }}>
            <Button
              variant="outlined"
              component="label"
              fullWidth
            >
              {resume ? `Resume: ${resume.name}` : 'Upload Resume (Required)'}
              <input
                type="file"
                name="resume"
                id="resume"
                onChange={onResumeChange}
                hidden
                required
              />
            </Button>
            <Typography variant="caption" display="block" color="text.secondary" sx={{ mt: 1 }}>
              PDF, DOC, DOCX, JPG, PNG
            </Typography>
          </Box>

          {/* Profile Photo Upload */}
          <Box sx={{ mb: 3 }}>
            <Button
              variant="outlined"
              component="label"
              fullWidth
            >
              {profilePhoto ? `Photo: ${profilePhoto.name}` : 'Upload Profile Photo (Optional)'}
              <input
                type="file"
                name="profilePhoto"
                id="profilePhoto"
                onChange={onPhotoChange}
                hidden
              />
            </Button>
            <Typography variant="caption" display="block" color="text.secondary" sx={{ mt: 1 }}>
              JPG, PNG, JPEG
            </Typography>
          </Box>

          <div>
            <Button
              type="submit"
              disabled={loading}
              variant="contained"
              fullWidth
              sx={{ py: 1.5, mt: 2 }}
            >
              {loading ? <CircularProgress size={24} /> : 'Submit Application'}
            </Button>
          </div>
        </Box>
      </Paper>
    </Container>
  );
}

export default ApplyJobPage;

