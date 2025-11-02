// client/src/pages/JobListPage.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

// Get the API URL from our .env.local file
const API_URL = import.meta.env.VITE_API_URL;

function JobListPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch all jobs from the backend when the page loads
    const fetchJobs = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API_URL}/api/jobs`);
        setJobs(res.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching jobs:', error);
        setLoading(false);
      }
    };

    fetchJobs();
  }, []); // The empty array means this runs once on page load

  if (loading) {
    return <div className="text-center py-10">Loading jobs...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">
        Current Job Openings
      </h1>
      
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul role="list" className="divide-y divide-gray-200">
          {jobs.length > 0 ? (
            jobs.map((job) => (
              <li key={job._id}>
                <div className="px-4 py-5 sm:px-6 hover:bg-gray-50">
                  <div className="flex items-center justify-between">
                    <p className="text-lg font-medium text-indigo-600 truncate">
                      {job.title}
                    </p>
                    <div className="ml-2 flex-shrink-0 flex">
                      <Link
                        to={`/apply/${job._id}`} // We'll make this route later
                        className="px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700"
                      >
                        Apply Now
                      </Link>
                    </div>
                  </div>
                  <div className="mt-2 sm:flex sm:justify-between">
                    <div className="sm:flex">
                      <p className="flex items-center text-sm text-gray-500">
                        {job.description.substring(0, 100)}...
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            ))
          ) : (
            <p className="text-center py-5 text-gray-500">
              No job openings at this time.
            </p>
          )}
        </ul>
      </div>
    </div>
  );
}

export default JobListPage;