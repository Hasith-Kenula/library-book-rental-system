import { NextFunction, Request, Response } from "express";
import { sendAuthError, sendSuccess } from "../utils/apiResponse";
import checkoutService from "../services/checkoutService";

export const checkout = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      sendAuthError(res);
      return;
    }

    const order = await checkoutService(userId);

    sendSuccess(res, 201, "Checkout completed successfully", { order });
  } catch (error) {
    next(error);
  }
};
