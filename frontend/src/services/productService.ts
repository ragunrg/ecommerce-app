import api from "./api";
import type { Category, PagedResult, Product, ProductDetail } from "../types";

export const getProducts = (
  page = 1,
  pageSize = 9,
  categoryId?: string,
  search?: string
): Promise<PagedResult<Product>> =>
  api.get("/api/products", {
    params: { page, pageSize, categoryId, search },
  });

export const getProductById = (id: string): Promise<ProductDetail> =>
  api.get(`/api/products/${id}`);

export const getCategories = (): Promise<Category[]> =>
  api.get("/api/categories");
