// server/middleware/upload.middleware.js
const multer = require('multer');
const { v2: cloudinary } = require('cloudinary');
const { CloudinaryStorage } = require('multer-storage-cloudinary');

// Configure Cloudinary (keys are in .env)
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// Configure Multer to use Cloudinary for storage
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'job-applications', // A folder name in your Cloudinary account
    allowed_formats: ['pdf', 'doc', 'docx', 'jpg', 'png', 'jpeg'],

    // Generate a unique public_id (filename)
    public_id: (req, file) => {
      // req.user.id is available from our authMiddleware
      // file.fieldname will be 'resume' or 'profilePhoto'
      return `app-${req.user.id}-${file.fieldname}-${Date.now()}`;
    }
  }
});

// Initialize Multer with the Cloudinary storage
const upload = multer({ storage: storage });

module.exports = upload;