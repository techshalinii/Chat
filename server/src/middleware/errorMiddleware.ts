import {
  Request,
  Response,
  NextFunction,
} from "express";


// Not Found Middleware
export const notFound = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const error = new Error(
    `Not Found - ${req.originalUrl}`
  );

  res.status(404);

  next(error);
};


// Global Error Handler
export const errorHandler = (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let statusCode =
    res.statusCode === 200
      ? 500
      : res.statusCode;

  let message = error.message;

  // Mongoose Bad ObjectId
  if (error.name === "CastError") {
    statusCode = 404;
    message = "Resource not found";
  }

  // Mongoose Duplicate Key
  if (error.code === 11000) {
    statusCode = 400;
    message = "Duplicate field value";
  }

  // Mongoose Validation Error
  if (error.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(
      error.errors
    )
      .map((val: any) => val.message)
      .join(", ");
  }

  res.status(statusCode).json({
    success: false,
    message,

    stack:
      process.env.NODE_ENV ===
      "production"
        ? null
        : error.stack,
  });
};