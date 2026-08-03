import authService from "../services/authService.js";
import { successResponse } from "../utils/apiResponse.js";

const register = async (req, res, next) => {
  try {
    const result =
      await authService.register(req.body);

    return successResponse(res, {
        statusCode: 201,
        message: "Registration successful.",
        data: result,
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const result =
      await authService.login(req.body);

    return successResponse(res, {
        message: "Login successful.",
        data: result,
    });
  } catch (error) {
    next(error);
  }
};

const me = async (req, res, next) => {
  try {
    const user =
      await authService.getCurrentUser(
        req.user._id
      );

    return successResponse(res, {
      message: "User data retrieved successfully.",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

const updateProfile = async (
  req,
  res,
  next
) => {
  try {
    const user =
      await authService.updateProfile(
        req.user._id,
        req.body
      );

    return successResponse(res, {
      message: "Profile updated successfully.",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

const changePassword = async (
  req,
  res,
  next
) => {
  try {
    const {
      currentPassword,
      newPassword,
    } = req.body;

    await authService.changePassword(
      req.user._id,
      currentPassword,
      newPassword
    );

    return successResponse(res, {
      message:
        "Password updated successfully.",
    });
  } catch (error) {
    next(error);
  }
};

const logout = async (
  req,
  res
) => {
  return successResponse(res, {
    message: "Logout successful.",
  });
};

export default {
  register,
  login,
  me,
  updateProfile,
  changePassword,
  logout
};