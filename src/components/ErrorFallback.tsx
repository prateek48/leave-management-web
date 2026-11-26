import type { FallbackProps } from "react-error-boundary";
import styles from "./ErrorFallback.module.css";

export function ErrorFallback({ error, resetErrorBoundary }: FallbackProps) {
  const message = error instanceof Error ? error.message : "Something went wrong";
  return (
    <div className={styles.fallback} role="alert">
      <p>{message}</p>
      <button type="button" onClick={resetErrorBoundary}>Retry</button>
    </div>
  );
}
