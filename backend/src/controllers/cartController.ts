import { NextFunction, Request, Response } from "express";
import { sendAuthError, sendError, sendSuccess } from "../utils/apiResponse";
import {
  addToCartService,
  getCartService,
  mergeGuestCartService,
  removeCartItemService,
  updateCartItemService,
} from "../services/cartService";
import {
  AddToCartInput,
  MergeGuestCartInput,
  UpdateCartItemInput,
} from "../types/cartTypes";
import { BookFormat } from "../types/bookTypes";

export const getCart = async (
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

    const cart = await getCartService(userId);

    sendSuccess(res, 200, "Cart retrieved successfully", { cart });
  } catch (error) {
    next(error);
  }
};

export const addToCart = async (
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

    const itemData = req.body as AddToCartInput;
    const cart = await addToCartService(userId, itemData);

    sendSuccess(res, 201, "Item added to cart successfully", { cart });
  } catch (error) {
    next(error);
  }
};

export const updateCartItem = async (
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

    const itemData: UpdateCartItemInput = {
      bookId: String(req.params.bookId),
      format: req.body.format as BookFormat,
      quantity: req.body.quantity,
    };

    const cart = await updateCartItemService(userId, itemData);

    sendSuccess(res, 200, "Cart item updated successfully", { cart });
  } catch (error) {
    next(error);
  }
};

export const removeCartItem = async (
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

    const format = req.query.format as BookFormat;

    const cart = await removeCartItemService(
      userId,
      String(req.params.bookId),
      format,
    );

    sendSuccess(res, 200, "Cart item removed successfully", { cart });
  } catch (error) {
    next(error);
  }
};

export const mergeGuestCart = async (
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

    const guestCarData = req.body as MergeGuestCartInput;

    const cart = await mergeGuestCartService(userId, guestCarData);

    sendSuccess(res, 200, "Guest cart merged successfully", { cart });
  } catch (error) {
    next(error);
  }
};
