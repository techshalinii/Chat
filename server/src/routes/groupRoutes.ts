import express from "express";

import {
  createGroup,
  getAllGroups,
  getSingleGroup,
  addMemberToGroup,
  removeMemberFromGroup,
  updateGroup,
  deleteGroup,
} from "../controllers/groupController";

import authMiddleware from "../middleware/authMiddleware";

import {
  validateGroup,
} from "../middleware/validationMiddleware";

import {
  apiLimiter,
} from "../middleware/rateLimiter";


const router = express.Router();


// Create Group
router.post(
  "/",
  authMiddleware,
  apiLimiter,
  validateGroup,
  createGroup
);


// Get All Groups
router.get(
  "/",
  authMiddleware,
  getAllGroups
);


// Get Single Group
router.get(
  "/:id",
  authMiddleware,
  getSingleGroup
);


// Update Group
router.put(
  "/:id",
  authMiddleware,
  updateGroup
);


// Delete Group
router.delete(
  "/:id",
  authMiddleware,
  deleteGroup
);


// Add Member To Group
router.put(
  "/add-member/:id",
  authMiddleware,
  addMemberToGroup
);


// Remove Member From Group
router.put(
  "/remove-member/:id",
  authMiddleware,
  removeMemberFromGroup
);


export default router;