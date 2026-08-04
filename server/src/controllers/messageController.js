import messageService from "../services/messageService.js";

import asyncHandler from "../utils/asyncHandler.js";

import {successResponse} from "../utils/ApiResponse.js";

export const createMessage =
  asyncHandler(async (req, res) => {
    const message =
      await messageService.createMessage(
        req.params.id,
        req.user._id,
        req.body
      );

    return successResponse(res, {
      statusCode: 201,
      data: message,
    });
  });

export const getMessages =
  asyncHandler(async (req, res) => {
    const messages =
      await messageService.getMessages(
        req.params.id,
        req.user._id
      );

    return successResponse(res, {
        statusCode: 200,
        data: messages,
    });
    await messageService.getMessages(
    req.params.id,
    req.user._id
    );

    return successResponse(res, {
      statusCode: 200,
      data: messages,
    });
});
