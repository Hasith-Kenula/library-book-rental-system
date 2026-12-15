import { NextFunction, Request, Response } from "express";
import AppError from "../utils/AppError";

const errorMiddleware = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  console.log(err);

  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
    return;
  }

  // Handle our custom application errors
  res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error",
    status: "error",
  });
};

export default errorMiddleware;
