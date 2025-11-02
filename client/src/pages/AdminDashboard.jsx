// client/src/pages/AdminDashboard.jsx
import React, { useState } from 'react';

function AdminDashboard() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
  });

  const { title, description } = formData;

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    // --- We will add the API call to /api/jobs/create here ---
    // This will require an Admin's auth token
    console.log('New job data:', formData);
    alert('New job submitted! (WIP)');
    setFormData({ title: '', description: '' }); // Clear form
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        Admin Dashboard
      </h1>

      {/* --- Create New Job Form --- */}
      <form onSubmit={onSubmit} className="bg-white shadow sm:rounded-lg p-6">
        <h2 className="text-xl font-medium text-gray-900 mb-4">
          Post a New Job
        </h2>
        <div className="space-y-6">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700">
              Job Title
            </label>
            <input
              type="text"
              name="title"
              id="title"
              value={title}
              onChange={onChange}
              required
              className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="e.g., Python Developer"
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">
              Job Description
            </label>
            <textarea
              name="description"
              id="description"
              rows={4}
              value={description}
              onChange={onChange}
              required
              className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Describe the role, requirements, etc."
            />
          </div>

          <div>
            <button
              type="submit"
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Post Job
            </button>
          </div>
        </div>
      </form>

      {/* --- We will add the list of all applications here --- */}
      {/* <h2 className="text-xl font-medium text-gray-900 mt-12 mb-4">
        All Candidate Applications
      </h2>
      <div className="bg-white shadow sm:rounded-lg p-6">
        ... List of applications will go here ...
      </div> */}
    </div>
  );
}

export default AdminDashboard;