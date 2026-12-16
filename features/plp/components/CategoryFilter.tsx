import type { Category } from "../types";
import styles from "./CategoryFilter.module.css";

interface CategoryFilterProps {
  categories: Category[];
  selected: Category | null;
  onSelect: (category: Category | null) => void;
}

export function CategoryFilter({
  categories,
  selected,
  onSelect,
}: CategoryFilterProps) {
  return (
    <div className={styles.filter}>
      <div className={styles.chips} role="group" aria-label="Filter by category">
        <button
          type="button"
          className={styles.chip}
          aria-pressed={selected === null}
          onClick={() => onSelect(null)}
        >
          All
        </button>
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={styles.chip}
            aria-pressed={selected === category}
            onClick={() => onSelect(category)}
          >
            {category}
          </button>
        ))}
      </div>
      {selected !== null && (
        <button
          type="button"
          className={styles.clear}
          onClick={() => onSelect(null)}
        >
          Clear filter
        </button>
      )}
    </div>
  );
}
