import mongoose from "mongoose";
import Cart from "../models/cartModel";
import Book from "../models/bookModel";
import {
  AddToCartInput,
  MergeGuestCartInput,
  UpdateCartItemInput,
} from "../types/cartTypes";
import { BookFormat } from "../types/bookTypes";

export const getCartService = async (userId: string) => {
  return Cart.findOne({ user: userId }).populate(
    "items.book",
    "title author category formats coverImageId",
  );
};

export const addToCartService = async (
  userId: string,
  itemData: AddToCartInput,
) => {
  const { bookId, format, quantity } = itemData;

  const book = await Book.findById(bookId);

  if (!book) {
    throw new Error("Book not found");
  }

  const selectedFormat = book.formats.find((item) => item.format === format);

  if (!selectedFormat) {
    throw new Error("Selected book format is not available");
  }

  if (quantity > selectedFormat.availableCopies) {
    throw new Error("Requested quantity exceeds available copies");
  }

  let cart = await Cart.findOne({ user: userId });

  if (!cart) {
    cart = new Cart({
      user: userId,
      items: [],
    });
  }

  const existingItem = cart.items.find(
    (item) => item.book.toString() === bookId && item.format === format,
  );

  if (existingItem) {
    const newQuantity = existingItem.quantity + quantity;

    if (newQuantity > selectedFormat.availableCopies) {
      throw new Error("Requested quantity exceeds available copies");
    }

    existingItem.quantity = newQuantity;
  } else {
    cart.items.push({
      book: new mongoose.Types.ObjectId(bookId),
      format,
      quantity,
    });
  }

  await cart.save();

  return getCartService(userId);
};

export const updateCartItemService = async (
  userId: string,
  itemData: UpdateCartItemInput,
) => {
  const { bookId, format, quantity } = itemData;

  const cart = await Cart.findOne({ user: userId });

  if (!cart) {
    throw new Error("Cart not found");
  }

  const cartItem = cart.items.find(
    (item) => item.book.toString() === bookId && item.format === format,
  );
  if (!cartItem) {
    throw new Error("Cart item not found");
  }

  const book = await Book.findById(bookId);

  if (!book) {
    throw new Error("Book not found");
  }

  const selectedFormat = book.formats.find((item) => item.format === format);

  if (!selectedFormat) {
    throw new Error("Selected book format is not available");
  }

  if (quantity > selectedFormat.availableCopies) {
    throw new Error("Requested quantity exceeds available copies");
  }

  cartItem.quantity = quantity;

  await cart.save();

  return getCartService(userId);
};

export const removeCartItemService = async (
  userId: string,
  bookId: string,
  format: BookFormat,
) => {
  const cart = await Cart.findOne({ user: userId });

  if (!cart) {
    throw new Error("Cart not found");
  }

  const itemIndex = cart.items.findIndex(
    (item) => item.book.toString() === bookId && item.format === format,
  );

  if (itemIndex === -1) {
    throw new Error("Cart item not found");
  }

  cart.items.splice(itemIndex, 1);

  await cart.save();

  return getCartService(userId);
};

export const mergeGuestCartService = async (
  userId: string,
  guestCartData: MergeGuestCartInput,
) => {
  const session = await mongoose.startSession();

  try {
    await session.withTransaction(async () => {
      // Find existing cart using the transaction session
      let cart = await Cart.findOne({ user: userId }).session(session);

      // Create a new cart if the user doesn't have one
      if (!cart) {
        cart = new Cart({
          user: userId,
          items: [],
        });
      }

      // Merge guest cart items
      for (const guestItem of guestCartData.items) {
        const { bookId, format, quantity } = guestItem;

        // Find book
        const book = await Book.findById(bookId).session(session);

        if (!book) {
          throw new Error(`Book not found: ${bookId}`);
        }

        // Check selected format
        const selectedFormat = book.formats.find(
          (item) => item.format === format,
        );

        if (!selectedFormat) {
          throw new Error(`Selected format is not available for ${book.title}`);
        }

        // Find existing cart item
        const existingItem = cart.items.find(
          (item) => item.book.toString() === bookId && item.format === format,
        );

        const newQuantity = existingItem
          ? existingItem.quantity + quantity
          : quantity;

        // Validate available stock
        if (newQuantity > selectedFormat.availableCopies) {
          throw new Error(
            `Requested quantity exceeds available copies for ${book.title}`,
          );
        }

        // Update existing item or add new item
        if (existingItem) {
          existingItem.quantity = newQuantity;
        } else {
          cart.items.push({
            book: new mongoose.Types.ObjectId(bookId),
            format,
            quantity,
          });
        }
      }

      // Save changes inside the transaction
      await cart.save({ session });
    });

    // Return updated cart after successful transaction
    return await getCartService(userId);
  } finally {
    await session.endSession();
  }
};
