import type { Order } from "./order.type";

export interface MyOrdersResponse {
  success: boolean;
  message: string;
  data: {
    orders: Order[];
  };
}
