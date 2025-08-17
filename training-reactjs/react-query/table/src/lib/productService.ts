import axios from "axios";
import { ProductResponse } from "@/types/product";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export async function fetchProducts(limit = 10, skip = 0): Promise<ProductResponse> {
  const res = await axios.get(`${BASE_URL}/products`, {
    params: { limit, skip },
  });
  return res.data;
}

export async function fetchProductsBySearch(query: string, limit = 10, skip = 0): Promise<ProductResponse> {
  const res = await axios.get(`${BASE_URL}/products/search`, {
    params: { q: query, limit, skip },
  });
  return res.data;
}
 