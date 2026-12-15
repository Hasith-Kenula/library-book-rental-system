import { BookFormat } from "./bookTypes";

//Order item input
export interface OrderItemInput {
  bookId: string;
  format: BookFormat;
  quantity: number;
}

export interface CheckoutInput {
  items: OrderItemInput[];
}
