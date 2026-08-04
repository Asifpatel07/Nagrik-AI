import {
  createContext,
  useEffect,
  useState,
} from "react";

import messageService from "../services/messageService";

import { useConversation } from "../hooks/useConversation";

export const MessageContext =
  createContext(null);

const MessageProvider = ({
  children,
}) => {
  const {
    currentConversation,
    loadConversations,
  } = useConversation();

  const [messages, setMessages] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const [typing, setTyping] =
    useState(false);

  /**
   * Load messages
   */
  const loadMessages =
    async (conversationId =
    currentConversation?._id) => {
      if (!conversationId) {
        setMessages([]);
        return;
      }
      setMessages([]);
      try {
        setLoading(true);

        const response =
          await messageService.getMessages(
            conversationId
          );

        setMessages(
          response.data || []
        );
      } catch (error) {
        console.error(
          "Failed to load messages",
          error
        );
      } finally {
        setLoading(false);
      }
    };

  /**
   * Send Message
   */
  const sendMessage = async (
    content
  ) => {
    if (!currentConversation?._id) {
      return;
    }

    try {
      setTyping(true);

      await messageService.sendMessage(
        currentConversation._id,
        content
      );

      await Promise.all([
        loadMessages(),
        loadConversations(),
      ]);
    } catch (error) {
      console.error(
        "Failed to send message",
        error
      );
      throw error;
    } finally {
      setTyping(false);
    }
  };

  /**
   * Delete Message
   */
  const deleteMessage =
    async (messageId) => {
      await messageService.deleteMessage(
        messageId
      );

      setMessages((prev) =>
        prev.filter(
          (message) =>
            message._id !== messageId
        )
      );
    };

  /**
   * Feedback
   */
  const updateFeedback =
    async (
      messageId,
      feedback
    ) => {
      await messageService.updateFeedback(
        messageId,
        feedback
      );

      await loadMessages();
    };

  useEffect(() => {
    if (!currentConversation?._id) {
      setMessages([]);
      return;
    }

    loadMessages();
  }, [currentConversation?._id]);

  const value = {
    messages,

    loading,

    typing,

    loadMessages,

    sendMessage,

    deleteMessage,

    updateFeedback,
  };

  return (
    <MessageContext.Provider
      value={value}
    >
      {children}
    </MessageContext.Provider>
  );
};

export default MessageProvider;