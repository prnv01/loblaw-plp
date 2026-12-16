import { useQuery } from "@tanstack/react-query";
import { PRODUCTS_QUERY_KEY, PRODUCTS_STALE_TIME_MS } from "../config";
import { dedupeById } from "../lib/dedupeById";
import { fetchProducts } from "../services/productsApi";

export function useProducts() {
  return useQuery({
    queryKey: PRODUCTS_QUERY_KEY,
    queryFn: ({ signal }) => fetchProducts(signal),
    select: dedupeById,
    staleTime: PRODUCTS_STALE_TIME_MS,
  });
}
