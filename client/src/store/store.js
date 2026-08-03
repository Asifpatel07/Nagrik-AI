import { configureStore } from "@reduxjs/toolkit";
import chatReducer from "./chatSlice";

import { saveChats } from "../utils/chatStorage";

export const store = configureStore({
  reducer: {
    chat: chatReducer,
  },
});

store.subscribe(() => {
  const state = store.getState();

  saveChats(state.chat);
});