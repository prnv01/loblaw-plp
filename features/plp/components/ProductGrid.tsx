import type { GridItem } from "../types";
import { ContentSlotRenderer } from "./ContentSlotRenderer";
import styles from "./ProductGrid.module.css";
import { ProductTile } from "./ProductTile";

interface ProductGridProps {
  items: GridItem[];
}

export function ProductGrid({ items }: ProductGridProps) {
  return (
    <ul className={styles.grid}>
      {items.map((item) =>
        item.kind === "product" ? (
          <li key={`product-${item.product.id}`}>
            <ProductTile product={item.product} />
          </li>
        ) : (
          <li
            key={`content-${item.slot.id}`}
            className={styles.fullWidth}
            style={{ gridRow: item.gridRow }}
          >
            <ContentSlotRenderer slot={item.slot} />
          </li>
        ),
      )}
    </ul>
  );
}
