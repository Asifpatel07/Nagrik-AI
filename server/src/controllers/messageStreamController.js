import Message from "../models/Message.js";
import Conversation from "../models/Conversation.js";

import ai from "../ai/index.js";

const streamMessage = async (req, res) => {
  const { role, content } = req.body;

  try {
    const conversation = await Conversation.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: "Conversation not found.",
      });
    }

    if (
      role !== "user" ||
      !content ||
      !content.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid message.",
      });
    }

    res.setHeader(
      "Content-Type",
      "text/event-stream"
    );

    res.setHeader(
      "Cache-Control",
      "no-cache, no-transform"
    );

    res.setHeader(
      "Connection",
      "keep-alive"
    );

    res.setHeader(
      "X-Accel-Buffering",
      "no"
    );

    res.flushHeaders();

    // Save user message
    const userMessage = await Message.create({
      conversation: conversation._id,
      role: "user",
      content: content.trim(),
    });

    // Tell frontend streaming has started
    res.write(
      `data: ${JSON.stringify({
        type: "start",
        message: userMessage,
      })}\n\n`
    );

    let assistantText = "";

    await ai.streamGenerate(
      [
        {
          role: "user",
          content: content.trim(),
        },
      ],
      (chunk) => {
        assistantText += chunk;

        res.write(
          `data: ${JSON.stringify({
            type: "token",
            content: chunk,
          })}\n\n`
        );
      }
    );

    // Persist final assistant response
    const assistantMessage =
      await Message.create({
        conversation: conversation._id,
        role: "assistant",
        content: assistantText,
      });

    conversation.lastMessage =
      assistantText;

    conversation.messageCount += 2;

    conversation.lastMessageAt =
      new Date();

    if (
      conversation.title ===
      "New Conversation"
    ) {
      conversation.title =
        content.length > 40
          ? content.slice(0, 40) + "..."
          : content;
    }

    await conversation.save();

    // Tell frontend streaming is complete
    res.write(
      `data: ${JSON.stringify({
        type: "done",
        message: assistantMessage,
        conversation: {
          _id: conversation._id,
          title: conversation.title,
          lastMessage: conversation.lastMessage,
          messageCount: conversation.messageCount,
          lastMessageAt: conversation.lastMessageAt,
        },
      })}\n\n`
    );

    res.end();
  } catch (error) {
    console.error(
      "Streaming message error:",
      error
    );

    if (!res.headersSent) {
      return res.status(500).json({
        success: false,
        message:
          "Failed to generate response.",
      });
    }

    res.write(
      `data: ${JSON.stringify({
        type: "error",
        message:
          "Failed to generate response.",
      })}\n\n`
    );

    res.end();
  }
};

export default streamMessage;