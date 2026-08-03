import bcrypt from "bcrypt";

import User from "../models/User.js";
import { generateToken } from "../utils/jwt.js";
import ApiError from "../utils/ApiError.js";

const register = async (payload) => {
  const existingUser = await User.findOne({
    email: payload.email,
  });

  if (existingUser) {
    throw new ApiError(
        409,
        "Email already registered."
    );
  }

//   const hashedPassword = await bcrypt.hash(
//     payload.password,
//     10
//   );

//   const user = await User.create({
//     ...payload,
//     password: hashedPassword,
//   });

  const user = await User.create(payload);

  const token = generateToken(user._id);

  return {
    user,
    token,
  };
};

const login = async ({
  email,
  password,
}) => {
  const user = await User.findOne({
    email,
  }).select("+password");

  if (!user) {
    throw new ApiError(
        401,
        "Invalid email or password."
    );
  }

  const matched = await bcrypt.compare(
    password,
    user.password
  );

  if (!matched) {
    throw new ApiError(
        401,
        "Invalid email or password."
    );
  }

  const token = generateToken(user._id);

  user.password = undefined;

  return {
    user,
    token,
  };
};

const getCurrentUser = async (
  userId
) => {
  return await User.findById(userId);
};

const updateProfile = async (
  userId,
  payload
) => {
  return await User.findByIdAndUpdate(
    userId,
    payload,
    {
      new: true,
      runValidators: true,
    }
  );
};

const changePassword = async (
  userId,
  currentPassword,
  newPassword
) => {
  const user = await User.findById(
    userId
  ).select("+password");

  if (!user) {
    throw new ApiError(
        404,
        "User not found."
    );  
    }

  const matched = await bcrypt.compare(
    currentPassword,
    user.password
  );

  if (!matched) {
    throw new ApiError(
        401,
        "Current password is incorrect."
    );
  }

//   const hashedPassword = await bcrypt.hash(
//     newPassword,
//     10
//   );

//   user.password = hashedPassword;
  user.password = newPassword;

  await user.save();

  return true;
};

export default {
  register,
  login,
  getCurrentUser,
  updateProfile,
  changePassword,
};