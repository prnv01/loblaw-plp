"use client";

import { useProducts } from "../hooks/useProducts";

export function ProductListingPage() {
  const { data: products, isPending, isError, error } = useProducts();

  if (isPending) {
    return <p role="status">Loading products…</p>;
  }

  if (isError) {
    return <p role="alert">{error.message}</p>;
  }

  return <p>{products.length} products loaded</p>;
}
