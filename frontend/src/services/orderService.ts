import api from "./api";
import type { Order, OrderItemRequest } from "../types";

interface PlaceOrderData {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: string;
  items: OrderItemRequest[];
}

export const placeOrder = (data: PlaceOrderData): Promise<Order> =>
  api.post("/api/orders", data);
