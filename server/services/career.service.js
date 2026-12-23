const { generate } = require('./ollama.service');
module.exports = async profile => generate(`Recommend three realistic career paths for this student. Explain fit, existing skills, gaps and first steps. Do not guarantee employment. Profile: ${JSON.stringify(profile)}. Return Markdown.`);
