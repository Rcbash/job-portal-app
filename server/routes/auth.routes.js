// server/routes/auth.routes.js
const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
let User = require('../models/user.model');

// POST: Register a new user
router.route('/register').post(async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if user already exists
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json('User already exists');
    }

    // Create new user
    user = new User({ name, email, password });

    // Hash password
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);

    await user.save();
    res.json('User registered successfully!');

  } catch (err) {
    res.status(500).json('Server error: ' + err);
  }
});

// POST: Log in a user
router.route('/login').post(async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json('Invalid credentials');
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json('Invalid credentials');
    }

    // Create a JWT token
    const payload = {
      user: {
        id: user.id,
        role: user.role
      }
    };

    // IMPORTANT: Add a JWT_SECRET to your .env file!
    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: 3600 }, // Token expires in 1 hour
      (err, token) => {
        if (err) throw err;
        res.json({ token, role: user.role });
      }
    );

  } catch (err) {
    res.status(500).json('Server error: ' + err);
  }
});

module.exports = router;