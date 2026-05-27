import express from "express";

import {
  getAllUsers,
  getSingleUser,
  updateUserProfile,
  deleteUser,
  searchUsers,
} from "../controllers/userController";

import authMiddleware from "../middleware/authMiddleware";

import {
  apiLimiter,
} from "../middleware/rateLimiter";


const router = express.Router();


// Get All Users
router.get(
  "/",
  authMiddleware,
  apiLimiter,
  getAllUsers
);


// Search Users
router.get(
  "/search",
  authMiddleware,
  searchUsers
);


// Get Single User
router.get(
  "/:id",
  authMiddleware,
  getSingleUser
);


// Update User Profile
router.put(
  "/:id",
  authMiddleware,
  updateUserProfile
);


// Delete User
router.delete(
  "/:id",
  authMiddleware,
  deleteUser
);


export default router;