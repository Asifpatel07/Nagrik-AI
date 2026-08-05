// ai/config.js

export default {
  provider:
    process.env.AI_PROVIDER || "ollama",

  ollama: {
    url:
      process.env.OLLAMA_URL,

    model:
      process.env.OLLAMA_MODEL,
  },

  gemini: {
    apiKey:
      process.env.GEMINI_API_KEY,

    model:
      process.env.GEMINI_MODEL,
  },
};

console.log({
  provider: process.env.AI_PROVIDER,
  ollamaUrl: process.env.OLLAMA_URL,
  ollamaModel: process.env.OLLAMA_MODEL,
});