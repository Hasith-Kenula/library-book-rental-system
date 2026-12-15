import type { BookFormat } from "../types/book.types";
import type { Cart, MergeGuestCartInput } from "../types/cart.types";
import api from "./api";

//Api response structure
interface CartApiResponse {
  success: boolean;
  message: string;
  data: {
    cart: Cart | null;
  };
}

//Get user's cart
export const getCart = async (): Promise<Cart | null> => {
  const response = await api.get<CartApiResponse>("/cart");

  return response.data.data.cart;
};

//Add item to cart
export const addToCart = async (
  bookId: string,
  format: BookFormat,
  quantity: number,
): Promise<Cart | null> => {
  const response = await api.post<CartApiResponse>("/cart/items", {
    bookId,
    format,
    quantity,
  });

  return response.data.data.cart;
};

//Update cart item quantity
export const updateCartItem = async (
  bookId: string,
  format: BookFormat,
  quantity: number,
): Promise<Cart | null> => {
  const response = await api.patch<CartApiResponse>(`/cart/items/${bookId}`, {
    format,
    quantity,
  });

  return response.data.data.cart;
};

//Remove item from cart
export const removeCartItem = async (
  bookId: string,
  format: BookFormat,
): Promise<Cart | null> => {
  const response = await api.delete<CartApiResponse>(`/cart/items/${bookId}`, {
    params: { format },
  });

  return response.data.data.cart;
};

//Merge guest cart with user's database cart
export const mergeGuestCart = async (
  guestCartData: MergeGuestCartInput,
): Promise<Cart | null> => {
  const response = await api.post<CartApiResponse>(
    "/cart/merge",
    guestCartData,
  );

  return response.data.data.cart;
};
