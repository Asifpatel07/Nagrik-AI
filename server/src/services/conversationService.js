import Conversation from "../models/Conversation.js";
import Message from "../models/Message.js";
import ApiError from "../utils/ApiError.js";

const createConversation = async (userId) => {
  return await Conversation.create({
    user: userId,
    title: "New Conversation",
  });
};

const getConversations = async (userId) => {
  return await Conversation.find({
    user: userId,
    archived: false,
  }).sort({
    lastMessageAt: -1,
  });
};

const getConversationById = async (
  conversationId,
  userId
) => {
  const conversation =
    await Conversation.findOne({
      _id: conversationId,
      user: userId,
    });

  if (!conversation) {
    throw new ApiError(
      404,
      "Conversation not found."
    );
  }

  return conversation;
};

const updateData = (payload) => {
  return {
    title: payload.title,
    archived: payload.archived,
    isPinned: payload.isPinned,
  };
};

const updateConversation = async (
  conversationId,
  userId,
  updateData
) => {
  const conversation =
    await Conversation.findOneAndUpdate(
      {
        _id: conversationId,
        user: userId,
      },
      updateData,
      {
        new: true,
      }
    );

  if (!conversation) {
    throw new ApiError(
      404,
      "Conversation not found."
    );
  }

  return conversation;
};

const deleteConversation = async (
  conversationId,
  userId
) => {
  const conversation =
    await Conversation.findOne({
      _id: conversationId,
      user: userId,
    });

  if (!conversation) {
    throw new ApiError(
      404,
      "Conversation not found."
    );
  }

  await Message.deleteMany({
    conversation: conversationId,
  });

  await conversation.deleteOne();

  return true;
};

export default {
  createConversation,
  getConversations,
  getConversationById,
  updateConversation,
  deleteConversation,
};