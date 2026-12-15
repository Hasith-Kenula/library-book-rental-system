import { BookFormat } from "./bookTypes";

export interface CartItemInput {
  bookId: string;
  format: BookFormat;
  quantity: number;
}

export interface AddToCartInput {
  bookId: string;
  format: BookFormat;
  quantity: number;
}

export interface UpdateCartItemInput {
  bookId: string;
  format: BookFormat;
  quantity: number;
}

export interface GuestCartItemInput {
  bookId: string;
  format: BookFormat;
  quantity: number;
}

export interface MergeGuestCartInput {
  items: GuestCartItemInput[];
}
