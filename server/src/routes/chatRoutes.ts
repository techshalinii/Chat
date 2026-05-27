import express from "express";

import {
  createChat,
  getUserChats,
  getSingleChat,
  createGroupChat,
  addGroupMember,
  removeGroupMember,
} from "../controllers/chatController";

import authMiddleware from "../middleware/authMiddleware";

import {
  apiLimiter,
} from "../middleware/rateLimiter";


const router = express.Router();


// Create Private Chat
router.post(
  "/",
  authMiddleware,
  apiLimiter,
  createChat
);


// Get All Chats Of User
router.get(
  "/user/:userId",
  authMiddleware,
  getUserChats
);


// Get Single Chat
router.get(
  "/:id",
  authMiddleware,
  getSingleChat
);


// Create Group Chat
router.post(
  "/group",
  authMiddleware,
  createGroupChat
);


// Add Member To Group
router.put(
  "/group/add/:id",
  authMiddleware,
  addGroupMember
);


// Remove Member From Group
router.put(
  "/group/remove/:id",
  authMiddleware,
  removeGroupMember
);


export default router;