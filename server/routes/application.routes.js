// server/routes/application.routes.js
const router = require('express').Router();
const authMiddleware = require('../middleware/auth.middleware');
const upload = require('../middleware/upload.middleware'); // Import the upload middleware
let Application = require('../models/application.model');
let Job = require('../models/job.model');

// @route   POST /api/applications/apply/:jobId
// @desc    Apply for a specific job (with file uploads)
// @access  Private (Candidate only)
router.post(
  '/apply/:jobId',
  authMiddleware, // 1. Check if user is logged in
  upload.fields([   // 2. Handle file uploads (resume & profilePhoto)
    { name: 'resume', maxCount: 1 },
    { name: 'profilePhoto', maxCount: 1 }
  ]),
  async (req, res) => { // 3. Run the route logic
    
    // Check if user is a Candidate
    if (req.user.role !== 'Candidate') {
      return res.status(403).json('Access denied. Only Candidates can apply.');
    }

    try {
      const jobId = req.params.jobId;
      const candidateId = req.user.id;

      // Check if the job exists
      const job = await Job.findById(jobId);
      if (!job) {
        return res.status(404).json('Job not found.');
      }

      // Check if candidate has already applied for this job
      const existingApplication = await Application.findOne({ jobId, candidateId });
      if (existingApplication) {
        return res.status(400).json('You have already applied for this job.');
      }
      
      // Check if resume file was uploaded
      if (!req.files || !req.files.resume || !req.files.resume[0]) {
        return res.status(400).json('Resume (PDF, DOCX, etc.) is required.');
      }
      
      // Get file details from the Cloudinary upload
      const resumeFile = req.files.resume[0];
      const profilePhotoFile = (req.files.profilePhoto && req.files.profilePhoto[0]) ? req.files.profilePhoto[0] : null;

      // Create new application
      const newApplication = new Application({
        jobId,
        candidateId,
        resumeUrl: resumeFile.path, // 'path' is the secure URL from Cloudinary
        resumeCloudId: resumeFile.filename, // 'filename' is the public_id
        profilePhotoUrl: profilePhotoFile ? profilePhotoFile.path : null,
        profilePhotoCloudId: profilePhotoFile ? profilePhotoFile.filename : null,
        status: 'Pending' // Explicitly set default status
      });

      await newApplication.save();
      res.json('Application submitted successfully!');

    } catch (err) {
      console.error(err);
      res.status(500).json('Server error: ' + err.message);
    }
  }
);

// @route   GET /api/applications
// @desc    Get ALL applications (Admin only)
// @access  Private (Admin only)
router.get('/', authMiddleware, async (req, res) => {
  if (req.user.role !== 'Admin') {
    return res.status(403).json('Access denied. Admin only.');
  }

  try {
    // Fetch all applications and populate them with Job and User details
    const applications = await Application.find()
      .populate('jobId', 'title') // Get the job title from the Job model
      .populate('candidateId', 'name email'); // Get name/email from User model

    res.json(applications);
  } catch (err) {
    res.status(500).json('Server error: ' + err);
  }
});

// @route   GET /api/applications/my
// @desc    Get all applications for the logged-in candidate
// @access  Private (Candidate only)
router.get('/my', authMiddleware, async (req, res) => {
  if (req.user.role !== 'Candidate') {
    return res.status(403).json('Access denied.');
  }

  try {
    const applications = await Application.find({ candidateId: req.user.id })
      .populate('jobId', 'title description'); // Get job details

    res.json(applications);
  } catch (err) {
    res.status(500).json('Server error: ' + err);
  }
});

// @route   PATCH /api/applications/update/:appId
// @desc    Update an application status and LPA (Admin only)
// @access  Private (Admin only)
router.patch('/update/:appId', authMiddleware, async (req, res) => {
  if (req.user.role !== 'Admin') {
    return res.status(403).json('Access denied. Admin only.');
  }

  try {
    const { status, assignedLPA } = req.body;
    const application = await Application.findById(req.params.appId);

    if (!application) {
      return res.status(404).json('Application not found.');
    }

    // Update the fields
    if (status) application.status = status; // 'Accepted' or 'Rejected'
    if (assignedLPA) application.assignedLPA = assignedLPA;

    await application.save();
    res.json('Application updated successfully.');

  } catch (err) {
    res.status(500).json('Server error: ' + err);
  }
});

module.exports = router;