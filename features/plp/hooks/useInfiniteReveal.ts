import { useCallback, useEffect, useState } from "react";
import { INFINITE_SCROLL_ROOT_MARGIN } from "../config";

export function useInfiniteReveal(total: number, pageSize: number) {
  const [requestedCount, setRequestedCount] = useState(pageSize);
  const [sentinel, setSentinel] = useState<HTMLElement | null>(null);

  const visibleCount = Math.min(requestedCount, total);
  const hasMore = visibleCount < total;

  const loadMore = useCallback(() => {
    setRequestedCount((count) => Math.min(count + pageSize, total));
  }, [pageSize, total]);

  useEffect(() => {
    if (!sentinel || !hasMore || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          loadMore();
        }
      },
      { rootMargin: INFINITE_SCROLL_ROOT_MARGIN },
    );
    observer.observe(sentinel);

    return () => observer.disconnect();
    // visibleCount re-creates the observer after each reveal, so a sentinel
    // that is still on screen (e.g. tall viewports) triggers the next page.
  }, [sentinel, hasMore, loadMore, visibleCount]);

  return { visibleCount, hasMore, loadMore, sentinelRef: setSentinel };
}
