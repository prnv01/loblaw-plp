import type { PromoBannerProps } from "../types";
import styles from "./PromoBanner.module.css";

export function PromoBanner({ eyebrow, title, description }: PromoBannerProps) {
  return (
    <aside className={styles.banner} aria-label={title}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.description}>{description}</p>
    </aside>
  );
}
