// client/src/pages/ApplyJobPage.jsx
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function ApplyJobPage() {
  const [resume, setResume] = useState(null);
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { jobId } = useParams(); // Gets the job's ID from the URL
  const navigate = useNavigate(); // To redirect after applying

  const onResumeChange = (e) => {
    setResume(e.target.files[0]);
  };

  const onPhotoChange = (e) => {
    setProfilePhoto(e.target.files[0]);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    
    if (!resume) {
      setError('A resume file (PDF, DOCX) is required.');
      return;
    }

    setLoading(true);
    setError('');

    // FormData is required for sending files
    const formData = new FormData();
    formData.append('resume', resume);
    if (profilePhoto) {
      formData.append('profilePhoto', profilePhoto);
    }
    
    // --- We will add the API call to /api/applications/apply/:jobId here ---
    // This call must include the user's auth token in the headers.
    
    console.log('Applying for job:', jobId);
    console.log('Resume file:', resume.name);
    console.log('Photo file:', profilePhoto ? profilePhoto.name : 'None');

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      alert('Application submitted successfully! (WIP)');
      // On success, we'll send them to their dashboard
      // navigate('/dashboard/candidate');
    }, 2000);
  };

  return (
    <div className="max-w-lg mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">
        Apply for Job
      </h1>
      <p className="text-center text-gray-600 mb-6">
        You are applying for job ID: {jobId}
      </p>

      <form onSubmit={onSubmit} className="bg-white shadow sm:rounded-lg p-6 space-y-6">
        {/* Resume Upload */}
        <div>
          <label htmlFor="resume" className="block text-sm font-medium text-gray-700">
            Resume (Required)
          </label>
          <p className="text-xs text-gray-500 mb-2">PDF, DOC, DOCX, JPG, PNG</p>
          <input
            type="file"
            name="resume"
            id="resume"
            onChange={onResumeChange}
            required
            className="mt-1 block w-full text-sm text-gray-500
                       file:mr-4 file:py-2 file:px-4
                       file:rounded-md file:border-0
                       file:text-sm file:font-semibold
                       file:bg-indigo-50 file:text-indigo-700
                       hover:file:bg-indigo-100"
          />
        </div>

        {/* Profile Photo Upload */}
        <div>
          <label htmlFor="profilePhoto" className="block text-sm font-medium text-gray-700">
            Profile Photo (Optional)
          </label>
          <p className="text-xs text-gray-500 mb-2">JPG, PNG, JPEG</p>
          <input
            type="file"
            name="profilePhoto"
            id="profilePhoto"
            onChange={onPhotoChange}
            className="mt-1 block w-full text-sm text-gray-500
                       file:mr-4 file:py-2 file:px-4
                       file:rounded-md file:border-0
                       file:text-sm file:font-semibold
                       file:bg-indigo-50 file:text-indigo-700
                       hover:file:bg-indigo-100"
          />
        </div>
        
        {error && (
          <div className="text-red-500 text-sm text-center">
            {error}
          </div>
        )}

        <div>
          <button
            type="submit"
            disabled={loading}
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-gray-400"
          >
            {loading ? 'Submitting...' : 'Submit Application'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ApplyJobPage;