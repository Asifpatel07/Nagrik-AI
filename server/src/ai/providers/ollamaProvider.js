import axios from "axios";

import config from "../config.js";
import systemPrompt from "../prompts/systemPrompt.js";

const generate = async (
  messages
) => {
  console.log(config.ollama.url);
console.log(`${config.ollama.url}/api/chat`);
  const response =
    await axios.post(
      `${config.ollama.url}/api/chat`,
      {
        model:
          config.ollama.model,

        stream: false,

        messages: [
          {
            role: "system",
            content: systemPrompt,
          },

          ...messages,
        ],
      }
    );

  return response.data.message.content;
};

export default {
  generate,
};