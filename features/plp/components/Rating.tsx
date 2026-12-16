import { MAX_RATING } from "../config";
import styles from "./Rating.module.css";

interface RatingProps {
  rate: number;
  count: number;
}

const STARS = "★".repeat(MAX_RATING);

export function Rating({ rate, count }: RatingProps) {
  const fillPercent = (Math.min(Math.max(rate, 0), MAX_RATING) / MAX_RATING) * 100;

  return (
    <div
      className={styles.rating}
      role="img"
      aria-label={`Rated ${rate} out of ${MAX_RATING}, ${count} reviews`}
    >
      <span className={styles.stars} aria-hidden="true">
        {STARS}
        <span className={styles.filled} style={{ width: `${fillPercent}%` }}>
          {STARS}
        </span>
      </span>
      <span className={styles.count} aria-hidden="true">
        ({count})
      </span>
    </div>
  );
}
