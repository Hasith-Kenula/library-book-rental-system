import { NextFunction, Request, Response } from "express";
import { sendAuthError, sendSuccess } from "../utils/apiResponse";
import getMyOrdersService from "../services/orderService";

// Get logged-in user's orders
export const getMyOrders = async (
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

    const orders = await getMyOrdersService(userId);

    sendSuccess(res, 200, "Orders retrieved successfully", { orders });
  } catch (error) {
    next(error);
  }
};
