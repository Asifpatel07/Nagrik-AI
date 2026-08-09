import api from "../api/axios";
import env from "../config/env";
const BASE_URL = "/messages";

/**
 * Get all messages of a conversation
 */
const getMessages = async (
  conversationId
) => {
  const response = await api.get(
    `/conversations/${conversationId}/messages`
  );

  return response.data;
};

/**
 * Send a user message
 */
const sendMessage = async (
  conversationId,
  payload
) => {
  const response = await api.post(
    `/conversations/${conversationId}/messages`,
    payload
  );

  return response.data;
};

/**
 * Delete a message
 */
const deleteMessage = async (
  messageId
) => {
  const response = await api.delete(
    `${BASE_URL}/${messageId}`
  );

  return response.data;
};

/**
 * Toggle message feedback
 */
const updateFeedback = async (
  messageId,
  feedback
) => {
  const response = await api.patch(
    `${BASE_URL}/${messageId}/feedback`,
    {
      feedback,
    }
  );

  return response.data;
};

const streamMessage = async (
  conversationId,
  body,
  onChunk,
  signal
) => {
  const response = await fetch(
    `${env.API_BASE_URL}/conversations/${conversationId}/messages/stream`,
    {
      method: "POST",

      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },

      body: JSON.stringify(body),

      signal,
    }
  );

  if (!response.ok) {
    let message =
      "Failed to stream message.";

    try {
      const data =
        await response.json();

      if (data?.message) {
        message = data.message;
      }
    } catch {
      // Ignore invalid JSON response
    }

    throw new Error(message);
  }

  if (!response.body) {
    throw new Error(
      "Streaming response body is unavailable."
    );
  }

  const reader =
    response.body.getReader();

  const decoder =
    new TextDecoder();

  let buffer = "";

  try {
    while (true) {
      const {
        value,
        done,
      } = await reader.read();

      if (done) break;

      buffer += decoder.decode(
        value,
        { stream: true }
      );

      const events =
        buffer.split("\n\n");

      buffer =
        events.pop() || "";

      for (const event of events) {
        const line = event
          .split("\n")
          .find((line) =>
            line.startsWith("data:")
          );

        if (!line) continue;

        try {
          const data =
            JSON.parse(
              line.replace(
                /^data:\s*/,
                ""
              )
            );

          onChunk(data);
        } catch (error) {
          console.error(
            "Failed to parse SSE event:",
            error
          );
        }
      }
    }
  } finally {
    reader.releaseLock();
  }
};

export default {
  getMessages,
  sendMessage,
  deleteMessage,
  updateFeedback,
  streamMessage,
};