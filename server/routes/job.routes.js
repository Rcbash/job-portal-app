// server/routes/job.routes.js
const router = require('express').Router();
const authMiddleware = require('../middleware/auth.middleware');
let Job = require('../models/job.model');

// @route   POST /api/jobs/create
// @desc    Create a new job posting
// @access  Private (Admin only)
router.post('/create', authMiddleware, async (req, res) => {
  // The authMiddleware ran first and added 'req.user'
  if (req.user.role !== 'Admin') {
    return res.status(403).json('Access denied. Only Admins can post jobs.');
  }

  try {
    const { title, description } = req.body;
    const newJob = new Job({
      title,
      description,
      // createdBy: req.user.id // We could even track which admin posted it
    });

    await newJob.save();
    res.json('Job posting created successfully!');

  } catch (err) {
    res.status(500).json('Server error: ' + err);
  }
});

// @route   GET /api/jobs
// @desc    Get all job postings
// @access  Public
router.get('/', async (req, res) => {
  try {
    const jobs = await Job.find();
    res.json(jobs);
  } catch (err) {
    res.status(500).json('Server error: ' + err);
  }
});

module.exports = router;