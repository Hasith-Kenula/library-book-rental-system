import { NextFunction, Request, Response } from "express";
import { sendError } from "../utils/apiResponse";
import jwt from "jsonwebtoken";

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const authHeader = req.headers.authorization;

  //Check whether the token exists
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    sendError(res, 401, "Authorization token is required");
    return;
  }

  const token = authHeader.slice(7);
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    next(new Error("JWT_SECRET is not defined"));
    return;
  }

  try {
    //Verify the JWT token
    const decode = jwt.verify(token, secret);

    if (typeof decode === "string" || typeof decode.id !== "string") {
      sendError(res, 401, "Invalid or expired token");
      return;
    }

    //Attach authenticated user ID to the request
    req.user = {
      id: decode.id,
    };
    next();
  } catch (error) {
    sendError(res, 401, "Invalid or expired token");
  }
};
