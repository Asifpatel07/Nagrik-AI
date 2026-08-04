import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    conversation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Conversation",
      required: true,
      index: true,
    },

    role: {
      type: String,
      enum: [
        "user",
        "assistant",
        "system",
      ],
      required: true,
    },

    content: {
      type: String,
      required: true,
      trim: true,
    },

    status: {
      type: String,
      enum: [
        "sent",
        "streaming",
        "completed",
        "error",
      ],
      default: "completed",
    },

    metadata: {
      tokens: {
        type: Number,
        default: 0,
      },

      model: {
        type: String,
        default: "",
      },

      responseTime: {
        type: Number,
        default: 0,
      },
    },
  },
  {
    timestamps: true,
  }
);

messageSchema.index({
  conversation: 1,
  createdAt: 1,
});

export default mongoose.model(
  "Message",
  messageSchema
);