import React, { useState, useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Container,
  Typography,
  Paper,
  Box,
  Button,
  List,
  ListItem,
  ListItemText,
  Divider,
  CircularProgress
} from '@mui/material';
import { useAuth } from '../context/AuthContext'; // Import useAuth

const API_URL = import.meta.env.VITE_API_URL;

function JobListPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth(); // Get user to check if they are a Candidate

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        setError('');
        const res = await fetch(`${API_URL}/api/jobs`);
        const data = await res.json();
        
        if (res.ok) {
          setJobs(data);
        } else {
          setError(data.msg || 'Failed to fetch jobs.');
        }
      } catch (err) {
        setError('Server error while fetching jobs.');
      }
      setLoading(false);
    };

    fetchJobs();
  }, []); // The empty array means this runs once on page load

  return (
    <Container maxWidth="md">
      <Paper sx={{ mt: 4, p: 4, borderRadius: 2 }}>
        <Typography component="h1" variant="h4" gutterBottom align="center">
          Current Job Openings
        </Typography>

        {loading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
            <CircularProgress />
          </Box>
        )}

        {error && (
          <Typography color="error" align="center" sx={{ my: 4 }}>
            {error}
          </Typography>
        )}

        {!loading && !error && (
          <List>
            {jobs.length > 0 ? (
              jobs.map((job, index) => (
                <React.Fragment key={job._id}>
                  <ListItem alignItems="flex-start" sx={{ p: 2 }}>
                    <ListItemText
                      primary={
                        <Typography variant="h6" color="primary.main">
                          {job.title}
                        </Typography>
                      }
                      secondary={
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                          {job.description}
                        </Typography>
                      }
                    />
                    <Box sx={{ ml: 2, minWidth: 100, textAlign: 'right' }}>
                      {/* Only show "Apply" if user is logged in AND is a Candidate */}
                      {user && user.role === 'Candidate' && (
                        <Button
                          component={RouterLink}
                          to={`/apply/${job._id}`}
                          variant="contained"
                          color="primary"
                        >
                          Apply Now
                        </Button>
                      )}
                      {/* Show "Login to Apply" if not logged in */}
                      {!user && (
                         <Button
                          component={RouterLink}
                          to={`/login`}
                          variant="outlined"
                          color="primary"
                        >
                          Login to Apply
                        </Button>
                      )}
                    </Box>
                  </ListItem>
                  {index < jobs.length - 1 && <Divider component="li" />}
                </React.Fragment>
              ))
            ) : (
              <Typography align="center" sx={{ p: 4 }}>
                No job openings at this time.
              </Typography>
            )}
          </List>
        )}
      </Paper>
    </Container>
  );
}

export default JobListPage;

