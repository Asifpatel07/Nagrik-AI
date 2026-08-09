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

const streamGenerate = async (
    messages,
    onChunk
) => {

    const response =
        await axios.post(

            `${config.ollama.url}/api/chat`,

            {

                model:
                    config.ollama.model,

                stream: true,

                messages: [

                    {
                        role: "system",
                        content: systemPrompt,
                    },

                    ...messages,

                ],

            },

            {

                responseType: "stream",

            }

        );

    return new Promise((resolve, reject) => {

        let fullText = "";

        response.data.on(
            "data",
            (chunk) => {

                const lines =
                    chunk
                        .toString()
                        .trim()
                        .split("\n");

                for (const line of lines) {

                    if (!line) continue;

                    const json =
                        JSON.parse(line);

                    if (json.message?.content) {

                        fullText +=
                            json.message.content;

                        onChunk(
                            json.message.content
                        );

                    }

                    if (json.done) {

                        resolve(fullText);

                    }

                }

            }
        );

        response.data.on(
            "error",
            reject
        );

    });

};

export default {
  generate,
  streamGenerate,
};