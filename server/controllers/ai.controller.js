const { generate } = require('../services/ollama.service');
const StudentProfile = require('../models/StudentProfile');
const InterviewSession = require('../models/InterviewSession');
async function profileContext(userId) {
  const p = await StudentProfile.findOne({ user: userId }).lean();
  if (!p) return 'No saved profile yet. Ask the student to provide education, skills and interests.';
  return JSON.stringify({ education:p.education, interests:p.interests, skills:p.skills, goals:p.goals });
}
exports.skills = async (req,res,next) => {
  try { const context=await profileContext(req.user.id);
    const result=await generate(`You are a practical skills assessor. Analyze this student profile: ${context}. Summarize strengths, likely skill gaps, suggested next skills and 3 practical projects. State this is a profile-based estimate, not a verified test. Return readable Markdown.`);
    res.json({result});
  } catch(e){ next(new Error(`Ollama request failed. Ensure Ollama is running and model is downloaded. Details: ${e.message}`)); }
};
exports.career = async (req,res,next) => {
  try { const context=await profileContext(req.user.id);
    const result=await generate(`You are CareerPath AI. Analyze this student profile: ${context}. Recommend 3 realistic career paths. For each give rationale, existing skills, skill gaps and a practical first step. State recommendations are guidance, not guarantees. Return readable Markdown.`);
    res.json({result});
  } catch(e){ next(new Error(`Ollama request failed. Ensure Ollama is running and model is downloaded. Details: ${e.message}`)); }
};
exports.roadmap = async (req,res,next) => {
  try { const {career='Full Stack Developer',duration='12 weeks'}=req.body; const context=await profileContext(req.user.id);
    const result=await generate(`Create a realistic ${duration} learning roadmap for ${career}. Student profile: ${context}. Include weekly goals, topics, hands-on tasks and a final portfolio project. Avoid job guarantees. Return Markdown.`);
    res.json({result});
  } catch(e){ next(new Error(`Ollama request failed: ${e.message}`)); }
};
exports.interview = async (req,res,next) => {
  try { const {role='Junior Web Developer',difficulty='Beginner',count=8}=req.body; const safeCount=Math.min(Math.max(Number(count)||8,1),15);
    const result=await generate(`Generate ${safeCount} ${difficulty} interview questions for ${role}. Mix technical, practical and behavioral questions. Give concise answer outlines. Return Markdown.`);
    await InterviewSession.create({user:req.user.id,role,difficulty,questionsMarkdown:result});
    res.json({result});
  } catch(e){ next(new Error(`Ollama request failed: ${e.message}`)); }
};
exports.chat = async (req,res,next) => {
  try { const message=String(req.body.message||'').trim();
    if(!message||message.length>2000) return res.status(400).json({message:'Message is required and must be under 2000 characters.'});
    const context=await profileContext(req.user.id);
    const result=await generate(`You are CareerPath AI, a supportive career guidance assistant. Student context: ${context}. Answer clearly and practically. Do not guarantee jobs, salaries or admissions. Student question: ${message}`);
    res.json({result});
  } catch(e){ next(new Error(`Ollama request failed: ${e.message}`)); }
};
exports.history = async (req,res,next) => {
  try { const sessions=await InterviewSession.find({user:req.user.id}).sort({createdAt:-1}).limit(20).select('role difficulty createdAt'); res.json({sessions}); }
  catch(e){next(e);}
};
