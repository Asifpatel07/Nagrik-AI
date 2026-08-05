import config from "./config.js";

import ollamaProvider
  from "./providers/ollamaProvider.js";

import geminiProvider
  from "./providers/geminiProvider.js";

const providers = {
  ollama: ollamaProvider,

  gemini: geminiProvider,
};

const ai =
  providers[config.provider];

if (!ai) {
  throw new Error(
    `Unknown AI provider: ${config.provider}`
  );
}

export default ai;