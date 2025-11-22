import { create } from "zustand";
import type { Product } from "../types/Product";
import { productApi } from "../api/productApi";

interface ProductState {
  products: Product[];
  loading: boolean;
  fetchProducts: () => Promise<void>;
  createProduct: (p: Omit<Product, "id">) => Promise<void>;
  updateProduct: (id: number, p: Partial<Product>) => Promise<void>;
  deleteProduct: (id: number) => Promise<void>;
}

export const useProductStore = create<ProductState>((set, get) => ({
  products: [],
  loading: false,

  fetchProducts: async () => {
    set({ loading: true });
    const data = await productApi.getAll();
    set({ products: data, loading: false });
  },

  createProduct: async (p) => {
    await productApi.create(p);
    await get().fetchProducts();
  },

  updateProduct: async (id, p) => {
    await productApi.update(id, p);
    await get().fetchProducts();
  },

  deleteProduct: async (id) => {
    await productApi.delete(id);
    await get().fetchProducts();
  },
}));
