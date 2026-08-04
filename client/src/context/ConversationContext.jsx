import {
  createContext,
  useEffect,
  useState,
} from "react";

import conversationService from "../services/conversationService";
import { useAuth } from "../hooks/useAuth";

export const ConversationContext =
  createContext(null);

const ConversationProvider = ({
  children,
}) => {
  const { isAuthenticated } =
    useAuth();

  const [conversations, setConversations] =
    useState([]);

  const [
    currentConversation,
    setCurrentConversation,
  ] = useState(null);

  const [loading, setLoading] =
    useState(false);

  const loadConversations =
    async () => {
      if (!isAuthenticated) {
        setConversations([]);
        setCurrentConversation(null);
        return;
      }

      try {
        setLoading(true);

        const response =
          await conversationService.getConversations();

        const list =
          response.data || [];

        setConversations(list);

        if (list.length === 0) {
          setCurrentConversation(null);
        } else {
          setCurrentConversation((previous) => {
            if (!previous) {
              return list[0];
            }

            const updated =
              list.find(
                (conversation) =>
                  conversation._id === previous._id
              );

            return updated || list[0];
          });
        }
      } catch (error) {
        console.error(
          "Failed to load conversations",
          error
        );
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    loadConversations();
  }, [isAuthenticated]);

  const createConversation = async () => {
    try {
      setLoading(true);

      const response =
        await conversationService.createConversation();

      console.log("SERVICE RESPONSE:", response);

      const conversation = response.data;

      console.log("CONVERSATION:", conversation);

      setConversations((prev) => {
        console.log("ADDING:", conversation);
        return [conversation, ...prev];
      });

      setCurrentConversation(conversation);

      return conversation;
    } finally {
      setLoading(false);
    }
  };

  const renameConversation =
    async (
      id,
      payload
    ) => {
      const response =
        await conversationService.updateConversation(
          id,
          payload
        );

      const updated =
        response.data;

      setConversations((prev) =>
        prev.map((conversation) =>
          conversation._id === id
            ? updated
            : conversation
        )
      );

      setCurrentConversation((prev) =>
        prev?._id === id
          ? updated
          : prev
      );

      return updated;
    };

  const deleteConversation =
    async (id) => {
      await conversationService.deleteConversation(
        id
      );

      setConversations((prev) => {
        const updated =
          prev.filter(
            (conversation) =>
              conversation._id !== id
          );

        if (
          currentConversation?._id === id
        ) {
          setCurrentConversation(
            updated[0] || null
          );
        }

        return updated;
      });
    };

  const value = {
    loading,

    conversations,

    currentConversation,

    setCurrentConversation,

    loadConversations,

    createConversation,

    renameConversation,

    deleteConversation,
  };

  return (
    <ConversationContext.Provider
      value={value}
    >
      {children}
    </ConversationContext.Provider>
  );
};

export default ConversationProvider;