const{generate}=require('./ollama.service');
module.exports=async({profile,career,duration})=>generate(`Create a ${duration} weekly learning roadmap for ${career}, including goals, topics, hands-on tasks and a portfolio project. Student profile: ${JSON.stringify(profile)}. Return Markdown.`);
