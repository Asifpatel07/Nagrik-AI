import Conversation from "../models/Conversation.js";
import Message from "../models/Message.js";

import ApiError from "../utils/ApiError.js";

const createMessage = async (
  conversationId,
  userId,
  payload
) => {
  const conversation =
    await Conversation.findOne({
      _id: conversationId,
      user: userId,
    });

    if (
        !payload.content ||
        !payload.content.trim()
    ) {
        throw new ApiError(
            400,
            "Message content is required."
        );
    }
    if (!conversation) {
        throw new ApiError(
        404,
        "Conversation not found."
        );
    }
    const allowedRoles = [
        "user",
        "assistant",
        "system",
    ];

    if (!allowedRoles.includes(payload.role)) {
        throw new ApiError(
            400,
            "Invalid message role."
        );
    }
  const message =
    await Message.create({
      conversation: conversation._id,
      role: payload.role,
      content: payload.content,
    });

  conversation.lastMessage =
    payload.content;

  if (
    conversation.title === "New Conversation"
  ) {
    conversation.title =
      payload.content.length > 40
        ? payload.content.slice(0, 40) + "..."
        : payload.content;
  }

  conversation.lastMessageAt =
    new Date();

  conversation.messageCount += 1;

  await conversation.save();

  return message;
};

const getMessages = async (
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

  return await Message.find({
    conversation: conversationId,
  }).sort({
    createdAt: 1,
  });
};

export default {
  createMessage,
  getMessages,
};