import { NextFunction, Request, Response } from "express";
import { BookFormat } from "../types/bookTypes";
import { isValidFormat, isValidQuantity } from "../utils/validator";
import { sendError } from "../utils/apiResponse";

//Validate add-to-cart request
export const validateAddToCart = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const { format, quantity } = req.body;

  if (!isValidFormat(format)) {
    sendError(res, 400, "Invalid book format");
    return;
  }

  if (!isValidQuantity(quantity)) {
    sendError(res, 400, "Quantity must be a positive integer");
    return;
  }
  next();
};

//Validate update-cart request
export const validateUpdateCartItem = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const { format, quantity } = req.body;

  if (!isValidFormat(format)) {
    sendError(res, 400, "Invalid book format");
    return;
  }

  if (!isValidQuantity(quantity)) {
    sendError(res, 400, "Quantity must be a positive integer");
    return;
  }

  next();
};

//Validate remove-cart request
export const validateRemoveCartItem = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const { format } = req.query;

  if (!isValidFormat(format)) {
    sendError(res, 400, "Invalid book format");
    return;
  }

  next();
};

//Validate merge guest cart request
export const validateMergeGuestCart = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const { items } = req.body;

  if (!Array.isArray(items) || items.length === 0) {
    sendError(res, 400, "Guest cart items are required");
    return;
  }

  for (const item of items) {
    if (
      !item ||
      typeof item.bookId !== "string" ||
      !/^[0-9a-fA-F]{24}$/.test(item.bookId)
    ) {
      sendError(res, 400, "Invalid Book ID in guest cart");
      return;
    }

    if (!isValidFormat(item.format)) {
      sendError(res, 400, "Invalid book format in guest cart");
      return;
    }

    if (!isValidQuantity(item.quantity)) {
      sendError(res, 400, "Quantity must be a positive integer");
      return;
    }
  }
  next();
};
