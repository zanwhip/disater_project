import { useQuery, keepPreviousData } from "@tanstack/react-query";

import { fetchProducts, fetchProductsBySearch } from "@/lib/productService";
import { ProductResponse } from "@/types/product";

export function useProducts(limit = 10, skip = 0, enabled = true) {
  return useQuery<ProductResponse, Error>({
    queryKey: ["products", limit, skip],
    queryFn: () => fetchProducts(limit, skip),
    enabled,
    staleTime: 1000 * 60 * 5,
    placeholderData: keepPreviousData,
  });
}

export function useSearchProducts(query: string, limit = 10, skip = 0, enabled = true) {
  return useQuery<ProductResponse, Error>({
    queryKey: ["products", "search", query, limit, skip],
    queryFn: () => fetchProductsBySearch(query, limit, skip),
    enabled,
    staleTime: 1000 * 60,
  });
}
