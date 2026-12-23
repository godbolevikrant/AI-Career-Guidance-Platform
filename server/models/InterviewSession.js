const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  role: { type: String, required: true }, difficulty: { type: String, default: 'Beginner' },
  questionsMarkdown: { type: String, required: true }
}, { timestamps: true });
module.exports = mongoose.model('InterviewSession', schema);
