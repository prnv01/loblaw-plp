"use client";

import { useState } from "react";
import { useProducts } from "../hooks/useProducts";
import { filterProducts } from "../lib/filterProducts";
import { getCategories } from "../lib/getCategories";
import type { Category, Product } from "../types";
import { CategoryFilter } from "./CategoryFilter";
import { ErrorState } from "./ErrorState";
import { ProductGridSkeleton } from "./ProductGridSkeleton";
import styles from "./ProductListingPage.module.css";
import { ProductResults } from "./ProductResults";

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
  const filteredProducts = filterProducts(products, category);
  const clearFilter = category === null ? undefined : () => setCategory(null);

  return (
    <>
      <div className={styles.toolbar}>
        <CategoryFilter
          categories={categories}
          selected={category}
          onSelect={setCategory}
        />
      </div>
      {/* Keyed by category so a filter change resets the revealed page count. */}
      <ProductResults
        key={category ?? "all"}
        products={filteredProducts}
        onClearFilter={clearFilter}
      />
    </>
  );
}
