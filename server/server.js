const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

// Load environment variables from .env file
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

// --- MIDDLEWARE ---

// 1. Enable CORS
app.use(cors()); 

// 2. Body Parser (Use a custom body parser to guarantee error handling)
// This must come BEFORE routes!
app.use(express.json()); 


// --- DATABASE CONNECTION ---
const uri = process.env.MONGO_URI;
// Use stricter connection options to debug connection errors if any occur later
mongoose.connect(uri, { 
    useNewUrlParser: true,
    useUnifiedTopology: true
});
const connection = mongoose.connection;
connection.once('open', () => {
  console.log("✅ MongoDB database connection established successfully");
});

// --- ROUTES ---
const authRouter = require('./routes/auth.routes');
const jobRouter = require('./routes/job.routes');
const applicationRouter = require('./routes/application.routes.js');

app.use('/api/auth', authRouter); 
app.use('/api/jobs', jobRouter); 
app.use('/api/applications', applicationRouter); 

// --- GLOBAL ERROR HANDLER ---
// This handler must be placed after all routes and middleware to catch crashes
app.use((err, req, res, next) => {
  console.error(err.stack);
  // Send a clean 500 JSON response to the client instead of HTML crash page
  res.status(500).json({ 
      msg: 'Server Error: An unexpected error occurred on the backend.',
      detail: err.message // Send the actual error message detail
  });
});

// --- START SERVER ---
app.listen(port, () => {
    console.log(`🚀 Server is running on port: ${port}`);
});
