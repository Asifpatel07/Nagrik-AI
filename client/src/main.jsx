import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";
import "./index.css";
import AuthProvider from "./context/AuthContext";
import ConversationProvider from "./context/ConversationContext";
import MessageProvider from "./context/MessageContext";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>
    <AuthProvider>
      <ConversationProvider>
        <MessageProvider>
          <App />
        </MessageProvider>
      </ConversationProvider>
    </AuthProvider>
  </React.StrictMode>
);