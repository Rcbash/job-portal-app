// client/src/pages/CandidateDashboard.jsx
import React, { useState, useEffect } from 'react';

// Mock data - This will come from our API (GET /api/applications/my)
const mockApplications = [
  {
    _id: '1',
    jobId: { title: 'Python Developer', description: 'Build awesome things with Python.' },
    status: 'Pending',
    assignedLPA: 0,
    appliedAt: '2025-11-01T10:00:00Z'
  },
  {
    _id: '2',
    jobId: { title: 'Software Engineer', description: 'Join our core engineering team.' },
    status: 'Accepted',
    assignedLPA: 14,
    appliedAt: '2025-10-28T09:00:00Z'
  },
  {
    _id: '3',
    jobId: { title: 'Data Scientist', description: 'Analyze big data...' },
    status: 'Rejected',
    assignedLPA: 0,
    appliedAt: '2025-10-25T14:30:00Z'
  },
];

function CandidateDashboard() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // --- We will add the API call to /api/applications/my here ---
    // This call must include the user's auth token
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setApplications(mockApplications);
      setLoading(false);
    }, 1000);
  }, []);

  // Helper to format the status with colors
  const getStatusBadge = (status) => {
    switch (status) {
      case 'Accepted':
        return 'bg-green-100 text-green-800';
      case 'Rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        My Applications
      </h1>

      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul role="list" className="divide-y divide-gray-200">
          {loading ? (
            <p className="text-center py-5">Loading your applications...</p>
          ) : applications.length > 0 ? (
            applications.map((app) => (
              <li key={app._id} className="p-4 sm:p-6">
                <div className="flex items-center justify-between">
                  <p className="text-lg font-medium text-indigo-600 truncate">
                    {app.jobId.title}
                  </p>
                  <span
                    className={`px-3 py-1 inline-flex text-xs font-semibold rounded-full ${getStatusBadge(app.status)}`}
                  >
                    {app.status}
                  </span>
                </div>
                <p className="mt-2 text-sm text-gray-600">
                  {app.jobId.description.substring(0, 100)}...
                </p>
                <div className="mt-4 flex justify-between items-end">
                  <p className="text-sm text-gray-500">
                    Applied on: {new Date(app.appliedAt).toLocaleDateString()}
                  </p>
                  {app.status === 'Accepted' && (
                    <p className="text-lg font-bold text-green-600">
                      Offer: {app.assignedLPA} LPA
                    </p>
                  )}
                </div>
              </li>
            ))
          ) : (
            <p className="text-center py-5 text-gray-500">
              You have not applied to any jobs yet.
            </p>
          )}
        </ul>
      </div>
    </div>
  );
}

export default CandidateDashboard;