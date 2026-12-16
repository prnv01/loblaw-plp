import styles from "./EmptyState.module.css";

interface EmptyStateProps {
  message: string;
  onClear?: () => void;
}

export function EmptyState({ message, onClear }: EmptyStateProps) {
  return (
    <div className={styles.empty}>
      <p className={styles.message}>{message}</p>
      {onClear && (
        <button type="button" className={styles.button} onClick={onClear}>
          Clear filter
        </button>
      )}
    </div>
  );
}
