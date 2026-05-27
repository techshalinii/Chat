import rateLimit from "express-rate-limit";


// Global API Limiter
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 mins

  max: 100, // Max requests per IP

  message: {
    success: false,
    message:
      "Too many requests, please try again later",
  },

  standardHeaders: true,

  legacyHeaders: false,
});


// Auth Limiter
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,

  max: 50, // Increased from 10 to avoid lockout during dev/testing

  message: {
    success: false,
    message:
      "Too many login attempts, please try later",
  },

  standardHeaders: true,

  legacyHeaders: false,
});


// Message Limiter
export const messageLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute

  max: 60,

  message: {
    success: false,
    message:
      "Message limit exceeded",
  },

  standardHeaders: true,

  legacyHeaders: false,
});