const{generate}=require('./ollama.service');
module.exports=async({role,difficulty,count})=>generate(`Generate ${count} ${difficulty} interview questions for ${role}, with concise answer outlines. Mix technical, practical and behavioral questions. Return Markdown.`);
