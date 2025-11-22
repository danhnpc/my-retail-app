import useSWR from "swr"
import { productApi } from "../api/productApi"

export function useProducts() {
  const {
    data: products,
    isLoading,
    error,
  } = useSWR("/products", () => productApi.getAll(), { revalidateOnFocus: false })

  return { products: products || [], isLoading, error }
}

export function useProduct(id: number) {
  const {
    data: product,
    isLoading,
    error,
  } = useSWR(`/product/${id}`, () => productApi.getById(id), { revalidateOnFocus: false })

  return { product, isLoading, error }
}
