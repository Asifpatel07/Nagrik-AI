import {
  createContext,
  useEffect,
  useState,
  useRef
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
    setCurrentConversation,
    loadConversations,
  } = useConversation();

  const [messages, setMessages] =
    useState([]);

  const abortControllerRef =
  useRef(null);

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
  const sendMessage = async (content) => {
    const controller =
      new AbortController();

    abortControllerRef.current =
      controller;
    
    if (!currentConversation?._id) {
      return;
    }

    const userId = `user-${Date.now()}-${Math.random()}`;
    const assistantId =
      `assistant-${Date.now()}-${Math.random()}`;

    const userMessage = {
      _id: userId,
      role: "user",
      content,
      createdAt: new Date().toISOString(),
    };

    const assistantMessage = {
      _id: assistantId,
      role: "assistant",
      content: "",
      streaming: true,
      createdAt: new Date().toISOString(),
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
      assistantMessage,
    ]);

    setTyping(true);

    try {
      await messageService.streamMessage(
        currentConversation._id,
        {
          role: "user",
          content,
        },
        (chunk) => {
          // Streaming token
          if (chunk.type === "token") {
            setMessages((prev) =>
              prev.map((message) =>
                message._id === assistantId
                  ? {
                      ...message,
                      content:
                        message.content +
                        chunk.content,
                    }
                  : message
              )
            );

            return;
          }

          // Streaming completed
          if (chunk.type === "done") {
            setMessages((prev) =>
              prev.map((message) =>
                message._id === assistantId
                  ? {
                      ...chunk.message,
                      streaming: false,
                    }
                  : message
              )
            );

            if (chunk.conversation) {
              setCurrentConversation((prev) =>
                prev
                  ? {
                      ...prev,
                      ...chunk.conversation,
                    }
                  : prev
              );
            }

            return;
          }

          // Streaming error
          if (chunk.type === "error") {
            setMessages((prev) =>
              prev.map((message) =>
                message._id === assistantId
                  ? {
                      ...message,
                      content:
                        chunk.message ||
                        "Sorry, I couldn't generate a response.",
                      streaming: false,
                      error: true,
                    }
                  : message
              )
            );
          }
        }
      );
      controller.signal

    } catch (error) {
      if (
        error.name === "AbortError"
      ) {
        console.log(
          "Message streaming cancelled."
        );

        return;
      }

      console.error(
        "Failed to send message:",
        error
      );

      setMessages((prev) =>
        prev.map((message) =>
          message._id === assistantId
            ? {
                ...message,
                content:
                  "Sorry, something went wrong while generating the response.",
                streaming: false,
                error: true,
              }
            : message
        )
      );
    } finally {
      abortControllerRef.current =
        null;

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

    };

  const cancelStreaming = () => {
    abortControllerRef.current?.abort();

    abortControllerRef.current =
      null;

    setTyping(false);

    setMessages((prev) =>
      prev.map((message) =>
        message.streaming
          ? {
              ...message,
              streaming: false,
              content:
                message.content ||
                "Response stopped.",
            }
          : message
      )
    );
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

    cancelStreaming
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