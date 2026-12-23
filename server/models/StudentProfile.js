const mongoose = require('mongoose');
const profileSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  education: { type: String, default: '' },
  interests: [{ type: String }],
  skills: [{ name: String, level: { type: String, enum: ['Beginner','Intermediate','Advanced'], default: 'Beginner' } }],
  goals: { type: String, default: '' }
}, { timestamps: true });
module.exports = mongoose.model('StudentProfile', profileSchema);
