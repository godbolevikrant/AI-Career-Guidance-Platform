
const User = require('../models/User');
const StudentProfile = require('../models/StudentProfile');
const ContactMessage = require('../models/ContactMessage');

// ================= ADMIN OVERVIEW =================
exports.overview = async (_req, res, next) => {
  try {
    const [
      totalUsers,
      totalStudents,
      totalAdmins,
      profilesCompleted
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: 'student' }),
      User.countDocuments({ role: 'admin' }),
      StudentProfile.countDocuments()
    ]);

    res.json({
      stats: {
        totalUsers,
        totalStudents,
        totalAdmins,
        profilesCompleted
      }
    });

  } catch (error) {
    next(error);
  }
};

// ================= GET ALL STUDENTS =================
exports.students = async (_req, res, next) => {
  try {
    const students = await User.find({ role: 'student' })
      .sort({ createdAt: -1 })
      .select('name email createdAt');

    res.json({ students });

  } catch (error) {
    next(error);
  }
};

// ================= GET ALL CONTACT MESSAGES =================
exports.messages = async (_req, res, next) => {
  try {
    const messages = await ContactMessage.find()
      .sort({ createdAt: -1 })
      .lean();

    res.json({
      success: true,
      count: messages.length,
      messages
    });

  } catch (error) {
    next(error);
  }
};
