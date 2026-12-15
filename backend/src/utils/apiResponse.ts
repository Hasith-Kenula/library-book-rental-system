import { Response } from "express";

//Standard success response
const sendSuccess = <T>(
  res: Response,
  statusCode: number,
  message: string,
  data?: T,
) => {
  return res.status(statusCode).json({
    success: true,
    message,
    ...(data !== undefined && { data }),
  });
};

//Standard error response
const sendError = (res: Response, statusCode: number, message: string) => {
  return res.status(statusCode).json({
    success: false,
    message,
  });
};

const sendAuthError = (res: Response) => {
  return res.status(401).json({
    success: false,
    message: "Authentication required",
  });
};

export { sendSuccess, sendError, sendAuthError };
