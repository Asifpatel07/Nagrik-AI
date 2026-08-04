import api from "../api/axios";

const BASE_URL = "/conversations";

/**
 * Get all conversations
 */
const getConversations = async () => {
  const response = await api.get(BASE_URL);

  return response.data;
};

/**
 * Get a single conversation
 */
const getConversation = async (
  conversationId
) => {
  const response = await api.get(
    `${BASE_URL}/${conversationId}`
  );

  return response.data;
};

/**
 * Create a new conversation
 */
const createConversation = async (
  payload = {}
) => {
  const response = await api.post(
    BASE_URL,
    payload
  );

  return response.data;
};

/**
 * Rename / Update conversation
 */
const updateConversation = async (
  conversationId,
  payload
) => {
  const response = await api.patch(
    `${BASE_URL}/${conversationId}`,
    payload
  );

  return response.data;
};

/**
 * Delete conversation
 */
const deleteConversation = async (
  conversationId
) => {
  const response = await api.delete(
    `${BASE_URL}/${conversationId}`
  );

  return response.data;
};

export default {
  getConversations,
  getConversation,
  createConversation,
  updateConversation,
  deleteConversation,
};