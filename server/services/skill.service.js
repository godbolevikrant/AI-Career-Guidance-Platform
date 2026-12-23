const{generate}=require('./ollama.service');
module.exports=async profile=>generate(`Analyze this self-reported student profile for strengths, likely gaps, next skills and 3 practical projects. Do not claim verified ability. Profile: ${JSON.stringify(profile)}. Return Markdown.`);
