import express from "express";

import {
  registerUser,
  loginUser,
  getMe,
} from "../controllers/authController";

import authMiddleware from "../middleware/authMiddleware";

import {
  validateRegister,
  validateLogin,
} from "../middleware/validationMiddleware";

import {
  authLimiter,
} from "../middleware/rateLimiter";


const router = express.Router();


// Register User
router.post(
  "/register",
  authLimiter,
  validateRegister,
  registerUser
);


// Login User
router.post(
  "/login",
  authLimiter,
  validateLogin,
  loginUser
);


// Get Current Logged In User
router.get(
  "/me",
  authMiddleware,
  getMe
);


export default router;