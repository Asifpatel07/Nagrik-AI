import conversationService from "../services/conversationService.js";

import asyncHandler from "../utils/asyncHandler.js";

import { successResponse } from "../utils/apiResponse.js";

export const createConversation =
  asyncHandler(async (req, res) => {
    const conversation =
      await conversationService.createConversation(
        req.user._id
      );

    return successResponse(res, {
      statusCode: 200,
      data: conversation,
    });
  });

export const getConversations = asyncHandler(
  async (req, res) => {
    const conversations =
      await conversationService.getConversations(
        req.user._id
      );

    return successResponse(res, {
      statusCode: 200,
      data: conversations,
    });
  }
);

export const getConversation =
  asyncHandler(async (req, res) => {
    const conversation =
      await conversationService.getConversationById(
        req.params.id,
        req.user._id
      );

    return successResponse(res, {
      statusCode: 200,
      data: conversation,
    });
  });

export const updateConversation =
  asyncHandler(async (req, res) => {
    const conversation =
      await conversationService.updateConversation(
        req.params.id,
        req.user._id,
        req.body
      );

    return successResponse(res, {
      statusCode: 200,
      data: conversation,
    });
  });

export const deleteConversation =
  asyncHandler(async (req, res) => {
    await conversationService.deleteConversation(
      req.params.id,
      req.user._id
    );

      return successResponse(res, {
        statusCode: 200,
        message: "Conversation deleted."
      });
  });