// server/models/application.model.js
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const applicationSchema = new Schema({
    jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
    candidateId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: {
      type: String,
      enum: ['Pending', 'Accepted', 'Rejected'],
      default: 'Pending'
    },
    assignedLPA: { type: Number, default: 0 },
  
    // --- ADD THESE NEW FIELDS ---
    resumeUrl: { type: String, required: true },
    resumeCloudId: { type: String, required: true }, // For deleting from Cloudinary
    profilePhotoUrl: { type: String },
    profilePhotoCloudId: { type: String } // For deleting from Cloudinary
    // --- END OF NEW FIELDS ---
  
  }, {
    timestamps: true,
  });

const Application = mongoose.model('Application', applicationSchema);
module.exports = Application;