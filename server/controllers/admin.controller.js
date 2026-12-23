const User=require('../models/User');
const StudentProfile=require('../models/StudentProfile');
exports.overview=async(_req,res,next)=>{try{
 const [totalUsers,totalStudents,totalAdmins,profilesCompleted]=await Promise.all([
 User.countDocuments(),User.countDocuments({role:'student'}),User.countDocuments({role:'admin'}),StudentProfile.countDocuments()
 ]);
 res.json({stats:{totalUsers,totalStudents,totalAdmins,profilesCompleted}});
}catch(e){next(e)}};
exports.students=async(_req,res,next)=>{try{
 const students=await User.find({role:'student'}).sort({createdAt:-1}).select('name email createdAt');res.json({students});
}catch(e){next(e)}};
