import api from "../api/axios";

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
  content
) => {
  const response = await api.post(
    `/conversations/${conversationId}/messages`,
    {
      role: "user",
      content,
    }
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

export default {
  getMessages,
  sendMessage,
  deleteMessage,
  updateFeedback,
};