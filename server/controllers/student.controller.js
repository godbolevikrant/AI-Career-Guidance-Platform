const StudentProfile = require('../models/StudentProfile');
exports.getProfile = async (req, res, next) => {
  try {
    const profile = await StudentProfile.findOne({ user: req.user.id });
    res.json({ profile });
  } catch (e) { next(e); }
};
exports.saveProfile = async (req, res, next) => {
  try {
    const { education = '', interests = [], skills = [], goals = '' } = req.body;
    const profile = await StudentProfile.findOneAndUpdate(
      { user: req.user.id }, { education, interests, skills, goals, user: req.user.id },
      { new: true, upsert: true, runValidators: true }
    );
    res.json({ profile });
  } catch (e) { next(e); }
};
