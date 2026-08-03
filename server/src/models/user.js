import mongoose from "mongoose";
import bcrypt from "bcrypt";

const preferenceSchema = new mongoose.Schema(
  {
    language: {
      type: String,
      default: "English",
    },

    theme: {
      type: String,
      default: "Light",
    },

    notifications: {
      email: {
        type: Boolean,
        default: true,
      },

      push: {
        type: Boolean,
        default: true,
      },

      sms: {
        type: Boolean,
        default: false,
      },
    },
  },
  {
    _id: false,
  }
);

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 8,
      select: false,
    },

    phone: {
      type: String,
      default: "",
    },

    state: {
      type: String,
      default: "",
    },

    district: {
      type: String,
      default: "",
    },

    preferences: {
      type: preferenceSchema,
      default: () => ({}),
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

userSchema.pre(
  "save",
  async function (next) {
    if (!this.isModified("password")) {
      return next();
    }

    this.password = await bcrypt.hash(
      this.password,
      10
    );

    next();
  }
);

export default mongoose.model(
  "User",
  userSchema
);