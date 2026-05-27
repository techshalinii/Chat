import express from "express";

import {
  uploadFile,
} from "../controllers/uploadController";

import upload from "../middleware/uploadMiddleware";

import authMiddleware from "../middleware/authMiddleware";

import {
  apiLimiter,
} from "../middleware/rateLimiter";


const router = express.Router();


// Upload Single File
router.post(
  "/",
  authMiddleware,
  apiLimiter,
  upload.single("file"),
  uploadFile
);


export default router;