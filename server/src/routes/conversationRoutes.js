import { Router } from "express";

import verifyJWT from "../middleware/authMiddleware.js";

import {
  createConversation,
  getConversations,
  getConversation,
  updateConversation,
  deleteConversation,
} from "../controllers/conversationController.js";
import streamMessage
  from "../controllers/messageStreamController.js";

import {
  createMessage,
  getMessages,
} from "../controllers/messageController.js";

const router = Router();

router.use(verifyJWT);

router
  .route("/")
  .post(createConversation)
  .get(getConversations);

router
  .route("/:id")
  .get(getConversation)
  .patch(updateConversation)
  .delete(deleteConversation);

router
  .route("/:id/messages")
  .post(createMessage)
  .get(getMessages);

router.post(
  "/:id/messages/stream",
  streamMessage
);
export default router;