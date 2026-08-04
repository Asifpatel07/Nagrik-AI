import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {
  createMessage,
  getMessages,
} from "../controllers/messageController.js";

const router = express.Router();

/**
 * GET messages of conversation
 */
router.get(
  "/:id",
  authMiddleware,
  getMessages
);

/**
 * POST message to conversation
 */
router.post(
  "/:id",
  authMiddleware,
  createMessage
);

export default router;