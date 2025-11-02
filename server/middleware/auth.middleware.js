// server/middleware/auth.middleware.js
const jwt = require('jsonwebtoken');

// This middleware will run on any route we apply it to
module.exports = function(req, res, next) {
  // Get the token from the request's header
  const token = req.header('x-auth-token');

  // Check if no token
  if (!token) {
    return res.status(401).json({ msg: 'No token, authorization denied' });
  }

  // Verify token
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.user; // Add the user's payload (id, role) to the request object
    next(); // Move on to the next function (the route's controller)
  } catch (err) {
    res.status(401).json({ msg: 'Token is not valid' });
  }
};