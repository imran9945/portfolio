import { useEffect, type RefObject } from "react";

/** Marks an element with data-seen the first time it scrolls into view. */
export function useSeen(ref: RefObject<HTMLElement | null>, threshold = 0.3) {
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        node.dataset.seen = "";
        observer.disconnect();
      },
      { threshold },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, threshold]);
}
