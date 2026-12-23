const axios = require('axios');

exports.generate = async (prompt) => {
  const base = process.env.OLLAMA_URL || 'http://127.0.0.1:11434';
  const model = process.env.OLLAMA_MODEL || 'llama3.2:1b';

  console.log("Ollama URL:", base);
  console.log("Ollama Model:", model);

  try {
    const response = await axios.post(`${base}/api/generate`, {
      model,
      prompt,
      stream: false
    }, { timeout: 120000 });

    return response.data.response;
  } catch (error) {
    console.error("Ollama Status:", error.response?.status);
    console.error("Ollama Details:", error.response?.data);
    throw error;
  }
};