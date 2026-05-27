import express from "express";
import cors from "cors";
import morgan from "morgan";


// Routes
import authRoutes from "./routes/authRoutes";
import userRoutes from "./routes/userRoutes";
import chatRoutes from "./routes/chatRoutes";
import messageRoutes from "./routes/messageRoutes";
import uploadRoutes from "./routes/uploadRoutes";
import groupRoutes from "./routes/groupRoutes";


// Middleware
import {
  apiLimiter,
} from "./middleware/rateLimiter";

import {
  notFound,
  errorHandler,
} from "./middleware/errorMiddleware";


// Utils
import {
  logInfo,
} from "./utils/logger";


const app = express();


// =========================
// MIDDLEWARE
// =========================

// JSON Parser
app.use(express.json());

// URL Encoded Parser
app.use(
  express.urlencoded({
    extended: true,
  })
);


// CORS
app.use(
  cors({
    origin:
      process.env.CLIENT_URL,

    credentials: true,
  })
);


// Morgan Logger
app.use(morgan("dev"));


// API Rate Limiter
app.use(apiLimiter);


// Request Logger
app.use((req, res, next) => {

  logInfo(
    `${req.method} ${req.originalUrl}`
  );

  next();

});


// =========================
// ROUTES
// =========================

// Base Route
app.get("/", (_, res) => {

  res.status(200).json({
    success: true,
    message:
      "Chat API Running Successfully 🚀",
  });

});


// Auth Routes
app.use(
  "/api/auth",
  authRoutes
);


// User Routes
app.use(
  "/api/users",
  userRoutes
);


// Chat Routes
app.use(
  "/api/chats",
  chatRoutes
);


// Message Routes
app.use(
  "/api/messages",
  messageRoutes
);


// Upload Routes
app.use(
  "/api/upload",
  uploadRoutes
);


// Group Routes
app.use(
  "/api/groups",
  groupRoutes
);


// =========================
// ERROR HANDLING
// =========================

// Not Found Middleware
app.use(notFound);


// Global Error Middleware
app.use(errorHandler);


export default app;