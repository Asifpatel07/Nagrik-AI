import express from "express";

import authController from "../controllers/authController.js";

import authMiddleware from "../middleware/authMiddleware.js";

import validate from "../validators/validate.js";

import {
  registerValidator,
  loginValidator,
  updateProfileValidator,
  changePasswordValidator,
} from "../validators/authValidator.js";

const router = express.Router();

/*
|--------------------------------------------------------------------------
| Public Routes
|--------------------------------------------------------------------------
*/

router.post(
  "/register",
  registerValidator,
  validate,
  authController.register
);

router.post(
  "/login",
  loginValidator,
  validate,
  authController.login
);

/*
|--------------------------------------------------------------------------
| Protected Routes
|--------------------------------------------------------------------------
*/

router.get(
  "/me",
  authMiddleware,
  authController.me
);

router.put(
  "/profile",
  authMiddleware,
  updateProfileValidator,
  validate,
  authController.updateProfile
);

router.put(
  "/change-password",
  authMiddleware,
  changePasswordValidator,
  validate,
  authController.changePassword
);

router.post(
  "/logout",
  authMiddleware,
  authController.logout
);

export default router;