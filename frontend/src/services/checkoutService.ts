import type { CheckoutResponse, Order } from "../types/order.type";
import api from "./api";

export const checkout = async (): Promise<Order> => {
  const response = await api.post<CheckoutResponse>("/checkout");

  return response.data.data.order;
};
