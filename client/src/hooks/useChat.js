import { useDispatch, useSelector } from "react-redux";

import {
  createChat,
  setActiveChat,
  renameChat,
  deleteChat,
  addUserMessage,
  addAssistantMessage,
  clearMessages,
  setLoading,
  setTyping,
} from "../store/chatSlice";

export const useChat = () => {
  const dispatch = useDispatch();

  const {
    chats,
    activeChatId,
    loading,
    typing,
  } = useSelector((state) => state.chat);

  // Current active chat
  const activeChat =
    chats.find((chat) => chat.id === activeChatId) || chats[0];

  // Current messages
  const messages = activeChat?.messages || [];

  /**
   * Send Message
   * (Temporary mock until backend integration)
   */
  const sendMessage = async (text) => {
    if (!text.trim()) return;

    dispatch(addUserMessage(text));

    dispatch(setTyping(true));
    dispatch(setLoading(true));

    // Temporary fake AI response
    setTimeout(() => {
      dispatch(
        addAssistantMessage(
          `This is a demo response for:\n\n**${text}**\n\nBackend integration is coming next.`
        )
      );

      dispatch(setTyping(false));
      dispatch(setLoading(false));
    }, 1000);
  };

  /**
   * Create New Chat
   */
  const newChat = () => {
    dispatch(createChat());
  };

  /**
   * Switch Chat
   */
  const openChat = (id) => {
    dispatch(setActiveChat(id));
  };

  /**
   * Delete Chat
   */
  const removeChat = (id) => {
    dispatch(deleteChat(id));
  };

  /**
   * Rename Chat
   */
  const updateChatTitle = (id, title) => {
    dispatch(renameChat({ id, title }));
  };

  /**
   * Clear Current Conversation
   */
  const clearChat = () => {
    dispatch(clearMessages());
  };

  return {
    // Current chat
    activeChat,

    // Messages
    messages,

    // Sidebar
    chats,
    activeChatId,

    // UI
    loading,
    typing,

    // Actions
    sendMessage,
    newChat,
    openChat,
    removeChat,
    updateChatTitle,
    clearChat,
  };
};