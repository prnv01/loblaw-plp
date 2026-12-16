"use client";

import { useState } from "react";
import { useProducts } from "../hooks/useProducts";
import { filterProducts } from "../lib/filterProducts";
import { getCategories } from "../lib/getCategories";
import type { Category, Product } from "../types";
import { CategoryFilter } from "./CategoryFilter";
import { EmptyState } from "./EmptyState";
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
        <FilterableProducts products={products} />
      )}
    </section>
  );
}

function FilterableProducts({ products }: { products: Product[] }) {
  const [category, setCategory] = useState<Category | null>(null);

  const categories = getCategories(products);
  const visibleProducts = filterProducts(products, category);
  const clearFilter = category === null ? undefined : () => setCategory(null);

  return (
    <>
      <div className={styles.toolbar}>
        <CategoryFilter
          categories={categories}
          selected={category}
          onSelect={setCategory}
        />
        <p className={styles.resultCount} aria-live="polite">
          Showing {visibleProducts.length}{" "}
          {visibleProducts.length === 1 ? "product" : "products"}
        </p>
      </div>
      {visibleProducts.length === 0 ? (
        <EmptyState message="No products found." onClear={clearFilter} />
      ) : (
        <ProductGrid products={visibleProducts} />
      )}
    </>
  );
}
