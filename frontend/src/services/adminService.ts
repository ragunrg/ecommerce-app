  import api from "./api";
import type { Order, PagedResult, Product, ProductDetail } from "../types";

export const getAdminProducts = (
  page = 1,
  pageSize = 10,
  search?: string
): Promise<PagedResult<Product>> =>
  api.get("/api/admin/products", { params: { page, pageSize, search } });

export const createProduct = (data: object): Promise<ProductDetail> =>
  api.post("/api/admin/products", data);

export const updateProduct = (id: string, data: object): Promise<ProductDetail> =>
  api.put(`/api/admin/products/${id}`, data);

export const deleteProduct = (id: string): Promise<void> =>
  api.delete(`/api/admin/products/${id}`);

export const getAllOrders = (): Promise<Order[]> =>
  api.get("/api/admin/orders");

export const updateOrderStatus = (id: string, status: string): Promise<void> =>
  api.put(`/api/admin/orders/${id}/status`, { status });
