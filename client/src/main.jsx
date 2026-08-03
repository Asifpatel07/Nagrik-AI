import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./store/store.js";
import App from "./App.jsx";
import "./index.css";
import { Toaster } from "react-hot-toast";
import AuthProvider from "./context/AuthContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <Provider store={store}>
        <App />
        <Toaster
          position="bottom-right"
          reverseOrder={false}
          gutter={10}
          toastOptions={{
              duration: 2500,

              success: {
                  iconTheme: {
                      primary: "#1E3A8A",
                      secondary: "#fff",
                  },
              },

              error: {
                  iconTheme: {
                      primary: "#dc2626",
                      secondary: "#fff",
                  },
              },

              style: {
                  borderRadius: "16px",
                  border: "1px solid #E2E8F0",
                  background: "#FFFFFF",
                  color: "#1E293B",
                  fontSize: "14px",
                  boxShadow:
                      "0 12px 32px rgba(15,23,42,.08)",
              },
          }}
        />

      </Provider>
    </AuthProvider>
  </React.StrictMode>
);

