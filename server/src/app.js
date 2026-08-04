import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
import errorHandler from "./middleware/errorHandler.js";
import conversationRoutes from "./routes/conversationRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());
app.use("/api/auth", authRoutes);
app.use(
  "/api/conversations",
  conversationRoutes
);
app.use(
  "/api/messages",
  messageRoutes
);

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Nagrik AI API is running",
  });
});

app.use(errorHandler);

export default app;