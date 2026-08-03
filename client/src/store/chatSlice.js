import { createSlice, nanoid } from "@reduxjs/toolkit";
import { loadChats } from "../utils/chatStorage";

const createNewChat = () => ({
  id: nanoid(),
  title: "New Chat",
  createdAt: Date.now(),
  updatedAt: Date.now(),
  messages: [],
});

const initialChat = createNewChat();

const persistedState = loadChats();

const initialState =
  persistedState || {
    chats: [initialChat],
    activeChatId: initialChat.id,
    loading: false,
    typing: false,
  };

const chatSlice = createSlice({
  name: "chat",

  initialState,

  reducers: {
    // ------------------------
    // Chat Management
    // ------------------------

    createChat: (state) => {
      const chat = createNewChat();

      state.chats.unshift(chat);
      state.activeChatId = chat.id;
    },

    setActiveChat: (state, action) => {
      state.activeChatId = action.payload;
    },

    renameChat: (state, action) => {
      const { id, title } = action.payload;

      const chat = state.chats.find((c) => c.id === id);

      if (chat) {
        chat.title = title;
        chat.updatedAt = Date.now();
      }
    },

    deleteChat: (state, action) => {
      const id = action.payload;

      state.chats = state.chats.filter((c) => c.id !== id);

      if (state.chats.length === 0) {
        const newChat = createNewChat();

        state.chats = [newChat];
        state.activeChatId = newChat.id;

        return;
      }

      if (state.activeChatId === id) {
        state.activeChatId = state.chats[0].id;
      }
    },

    // ------------------------
    // Messages
    // ------------------------

    addUserMessage: (state, action) => {
      const chat = state.chats.find(
        (c) => c.id === state.activeChatId
      );

      if (!chat) return;

      chat.messages.push({
        id: nanoid(),
        role: "user",
        content: action.payload,
        createdAt: Date.now(),
      });

      chat.updatedAt = Date.now();

      if (
        chat.title === "New Chat" &&
        chat.messages.length === 1
      ) {
        chat.title =
          action.payload.length > 35
            ? action.payload.slice(0, 35) + "..."
            : action.payload;
      }
    },

    addAssistantMessage: (state, action) => {
      const chat = state.chats.find(
        (c) => c.id === state.activeChatId
      );

      if (!chat) return;

      chat.messages.push({
        id: nanoid(),
        role: "assistant",
        content: action.payload,
        createdAt: Date.now(),
      });

      chat.updatedAt = Date.now();
    },

    clearMessages: (state) => {
      const chat = state.chats.find(
        (c) => c.id === state.activeChatId
      );

      if (!chat) return;

      chat.messages = [];
      chat.title = "New Chat";
    },

    removeLastAssistantMessage: (state) => {
      const chat = state.chats.find(
        (c) => c.id === state.activeChatId
      );

      if (!chat) return;

      for (let i = chat.messages.length - 1; i >= 0; i--) {
        if (chat.messages[i].role === "assistant") {
          chat.messages.splice(i, 1);
          break;
        }
      }

      chat.updatedAt = Date.now();
    },

    setMessageFeedback: (state, action) => {
      const { chatId, messageId, feedback } = action.payload;

      const chat = state.chats.find((c) => c.id === chatId);

      if (!chat) return;

      const message = chat.messages.find(
        (m) => m.id === messageId
      );

      if (!message) return;

      // Toggle same reaction
      if (message.feedback === feedback) {
        message.feedback = null;
      } else {
        message.feedback = feedback;
      }
    },

    // ------------------------
    // UI
    // ------------------------

    setLoading: (state, action) => {
      state.loading = action.payload;
    },

    setTyping: (state, action) => {
      state.typing = action.payload;
    },
  },
});

export const {
  createChat,
  setActiveChat,
  renameChat,
  deleteChat,

  addUserMessage,
  addAssistantMessage,
  clearMessages,
  removeLastAssistantMessage,
  setMessageFeedback,
  
  setLoading,
  setTyping,
} = chatSlice.actions;

export default chatSlice.reducer;