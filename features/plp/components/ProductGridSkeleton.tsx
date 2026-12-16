import { SKELETON_TILE_COUNT } from "../config";
import gridStyles from "./ProductGrid.module.css";
import styles from "./ProductGridSkeleton.module.css";

export function ProductGridSkeleton() {
  return (
    <div role="status" aria-label="Loading products">
      <ul className={gridStyles.grid} aria-hidden="true">
        {Array.from({ length: SKELETON_TILE_COUNT }, (_, index) => (
          <li key={index} className={styles.tile}>
            <div className={`${styles.block} ${styles.image}`} />
            <div className={`${styles.block} ${styles.line}`} />
            <div className={`${styles.block} ${styles.line} ${styles.short}`} />
            <div className={`${styles.block} ${styles.button}`} />
          </li>
        ))}
      </ul>
    </div>
  );
}
