// server/models/user.model.js
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userSchema = new Schema({
  email: { type: String, required: true, unique: true, trim: true },
  password: { type: String, required: true },
  name: { type: String, required: true },
  role: {
    type: String,
    enum: ['Candidate', 'Admin'], // Users can be one of two roles
    default: 'Candidate'
  }
}, {
  timestamps: true,
});

const User = mongoose.model('User', userSchema);
module.exports = User;