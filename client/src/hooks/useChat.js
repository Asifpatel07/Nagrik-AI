import { useConversation } from "./useConversation";
import { useMessage } from "./useMessage";

import { showSuccess } from "../utils/toast";

export const useChat = () => {
  const {
    conversations,
    currentConversation,
    setCurrentConversation,
    createConversation,
    renameConversation,
    deleteConversation,
  } = useConversation();

  const {
    messages,
    loading,
    typing,
    sendMessage,
    loadMessages,
    deleteMessage,
    updateFeedback,
  } = useMessage();

  /**
   * Create new conversation
   */
  const newChat = async () => {
    const conversation =
      await createConversation();

    showSuccess(
      "Conversation created."
    );

    return conversation;
  };

  /**
   * Open conversation
   */
  const openChat = (conversationId) => {
    if (
      currentConversation?._id ===
      conversationId
    ) {
      return;
    }

    const conversation =
      conversations.find(
        (item) =>
          item._id === conversationId
      );

    if (!conversation) {
      return;
    }

    setCurrentConversation(
      conversation
    );
  };

  /**
   * Rename conversation
   */
  const updateChatTitle =
    async (id, title) => {
      await renameConversation(id, {
        title,
      });

      showSuccess(
        "Conversation renamed."
      );
    };

  /**
   * Delete conversation
   */
  const removeChat =
    async (id) => {
      await deleteConversation(id);

      showSuccess(
        "Conversation deleted."
      );
    };

  /**
   * Feedback wrapper
   */
  const setFeedback =
    async (
      messageId,
      feedback
    ) => {
      await updateFeedback(
        messageId,
        feedback
      );

      showSuccess(
        "Feedback saved."
      );
    };

  /**
   * Temporary placeholder.
   * Will become "Clear Conversation"
   * in a later phase.
   */
  const clearChat = () => {};

  /**
   * Placeholder until AI regeneration
   * is implemented.
   */
  const retryLastResponse =
    () => {
      showSuccess(
        "Regenerate response coming soon."
      );
    };

  return {
    /**
     * Conversations
     */

    chats: conversations,

    activeChat:
      currentConversation,

    activeChatId:
      currentConversation?._id,

    /**
     * Messages
     */

    messages,

    /**
     * UI
     */

    loading,

    typing,

    /**
     * Conversation Actions
     */

    newChat,

    openChat,

    updateChatTitle,

    removeChat,

    /**
     * Message Actions
     */

    sendMessage,

    loadMessages,

    deleteMessage,

    setFeedback,

    /**
     * Temporary
     */

    retryLastResponse,

    clearChat,
  };
};