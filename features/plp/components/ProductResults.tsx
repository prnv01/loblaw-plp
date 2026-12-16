import { CONTENT_SLOTS, MAX_COLUMNS, PAGE_SIZE } from "../config";
import { useInfiniteReveal } from "../hooks/useInfiniteReveal";
import { buildGridItems } from "../lib/buildGridItems";
import type { Product } from "../types";
import { EmptyState } from "./EmptyState";
import { ProductGrid } from "./ProductGrid";
import styles from "./ProductResults.module.css";

interface ProductResultsProps {
  products: Product[];
  onClearFilter?: () => void;
}

export function ProductResults({ products, onClearFilter }: ProductResultsProps) {
  const { visibleCount, hasMore, loadMore, sentinelRef } = useInfiniteReveal(
    products.length,
    PAGE_SIZE,
  );

  if (products.length === 0) {
    return <EmptyState message="No products found." onClear={onClearFilter} />;
  }

  return (
    <>
      <p className={styles.resultCount} aria-live="polite">
        Showing {visibleCount} of {products.length}{" "}
        {products.length === 1 ? "product" : "products"}
      </p>
      <ProductGrid
        items={buildGridItems(
          products.slice(0, visibleCount),
          CONTENT_SLOTS,
          MAX_COLUMNS,
        )}
      />
      <div className={styles.footer}>
        {hasMore ? (
          <>
            <div ref={sentinelRef} className={styles.sentinel} aria-hidden="true" />
            <button type="button" className={styles.loadMore} onClick={loadMore}>
              Load more
            </button>
          </>
        ) : (
          <p className={styles.end}>
            You&apos;ve seen all {products.length}{" "}
            {products.length === 1 ? "product" : "products"}.
          </p>
        )}
      </div>
    </>
  );
}
