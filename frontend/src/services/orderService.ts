import type { Order } from "../types/order.type";
import type { MyOrdersResponse } from "../types/order.types";
import api from "./api";

export const getMyOrders = async (): Promise<Order[]> => {
  const response = await api.get<MyOrdersResponse>("/orders/my-orders");

  return response.data.data.orders;
};
