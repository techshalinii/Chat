import {
  Request,
  Response,
  NextFunction,
} from "express";


// Validate Register
export const validateRegister = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const {
    username,
    email,
    password,
  } = req.body;

  // Required fields
  if (
    !username ||
    !email ||
    !password
  ) {
    return res.status(400).json({
      success: false,
      message:
        "Username, email and password are required",
    });
  }

  // Username length
  if (username.length < 3) {
    return res.status(400).json({
      success: false,
      message:
        "Username must be at least 3 characters",
    });
  }

  // Email validation
  const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Invalid email format",
    });
  }

  // Password validation
  if (password.length < 6) {
    return res.status(400).json({
      success: false,
      message:
        "Password must be at least 6 characters",
    });
  }

  next();
};


// Validate Login
export const validateLogin = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { email, password } =
    req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message:
        "Email and password are required",
    });
  }

  next();
};


// Validate Message
export const validateMessage = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const {
    chatId,
    text,
  } = req.body;

  if (!chatId) {
    return res.status(400).json({
      success: false,
      message:
        "Chat ID is required",
    });
  }

  // Prevent empty message
  if (
    !text &&
    !req.body.image &&
    !req.body.file
  ) {
    return res.status(400).json({
      success: false,
      message:
        "Message cannot be empty",
    });
  }

  next();
};


// Validate Group
export const validateGroup = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const {
    groupName,
    members,
  } = req.body;

  if (!groupName || !members) {
    return res.status(400).json({
      success: false,
      message:
        "Group name and members required",
    });
  }

  if (!Array.isArray(members)) {
    return res.status(400).json({
      success: false,
      message:
        "Members must be an array",
    });
  }

  if (members.length < 2) {
    return res.status(400).json({
      success: false,
      message:
        "At least 2 members required",
    });
  }

  next();
};