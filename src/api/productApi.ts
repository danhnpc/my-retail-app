import axiosClient from "./axiosClient";
import type { Product } from "../types/Product";

export const productApi = {
  getAll: (): Promise<Product[]> => axiosClient.get("/product"),
  getById: (id: number): Promise<Product> => axiosClient.get(`/product/${id}`),
  create: (data: Omit<Product, "id">): Promise<Product> =>
    axiosClient.post("/product", data),
  update: (id: number, data: Partial<Product>): Promise<void> =>
    axiosClient.put(`/product/${id}`, data),
  delete: (id: number): Promise<void> =>
    axiosClient.delete(`/product/${id}`),
};
