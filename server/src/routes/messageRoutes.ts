import express from "express";

import {
  sendMessage,
  getChatMessages,
  deleteMessage,
  markMessageAsSeen,
} from "../controllers/messageController";

import authMiddleware from "../middleware/authMiddleware";

import {
  validateMessage,
} from "../middleware/validationMiddleware";

import {
  messageLimiter,
} from "../middleware/rateLimiter";


const router = express.Router();


// Send Message
router.post(
  "/",
  authMiddleware,
  messageLimiter,
  validateMessage,
  sendMessage
);


// Get All Messages Of Chat
router.get(
  "/:chatId",
  authMiddleware,
  getChatMessages
);


// Delete Message
router.delete(
  "/:id",
  authMiddleware,
  deleteMessage
);


// Mark Message As Seen
router.put(
  "/seen/:id",
  authMiddleware,
  markMessageAsSeen
);


export default router;