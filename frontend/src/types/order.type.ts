import type { BookCategory, BookFormat } from "./book.types";

export interface OrderBook {
  _id: string;
  title: string;
  author: string;
  category: BookCategory;
}

export interface OrderItem {
  book: OrderBook;
  format: BookFormat;
  quantity: number;
}

export interface Order {
  _id: string;
  user: string;
  items: OrderItem[];
  totalFee: number;
  orderDate: string;
  dueDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface CheckoutResponse {
  success: boolean;
  message: string;
  data: {
    order: Order;
  };
}
