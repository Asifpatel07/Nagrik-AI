import { createSlice, nanoid } from "@reduxjs/toolkit";

const createNewChat = () => ({
  id: nanoid(),
  title: "New Chat",
  createdAt: Date.now(),
  updatedAt: Date.now(),
  messages: [],
});

const initialChat = createNewChat();

const initialState = {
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

  setLoading,
  setTyping,
} = chatSlice.actions;

export default chatSlice.reducer;