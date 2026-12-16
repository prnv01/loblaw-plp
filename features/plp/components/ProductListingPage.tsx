"use client";

import { useProducts } from "../hooks/useProducts";
import { ErrorState } from "./ErrorState";
import { ProductGrid } from "./ProductGrid";
import { ProductGridSkeleton } from "./ProductGridSkeleton";
import styles from "./ProductListingPage.module.css";

export function ProductListingPage() {
  const { data: products, isPending, isError, error, refetch } = useProducts();

  return (
    <section className={styles.page}>
      <h1 className={styles.heading}>Products</h1>
      {isPending ? (
        <ProductGridSkeleton />
      ) : isError ? (
        <ErrorState message={error.message} onRetry={() => void refetch()} />
      ) : (
        <ProductGrid products={products} />
      )}
    </section>
  );
}
