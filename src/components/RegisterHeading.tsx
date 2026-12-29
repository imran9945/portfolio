"use client";

import { useEffect, useRef } from "react";

type Props = { children: string; id?: string; as?: "h2" | "p"; className?: string };

/**
 * Text printed in two inks that slide into register when it is reached.
 * Give it a new `key` to print it again with new words.
 */
export function RegisterHeading({ children, id, as: Tag = "h2", className = "heading" }: Props) {
  const ref = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        node.dataset.seen = "";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    observer.observe(node);
    // Once printed, drop the ink copies so nothing but plain text is left.
    const finish = (event: AnimationEvent) => {
      if (event.animationName === "register-right") node.dataset.seen = "done";
    };
    node.addEventListener("animationend", finish);
    return () => {
      observer.disconnect();
      node.removeEventListener("animationend", finish);
    };
  }, []);

  return (
    <Tag ref={ref} id={id} className={`inked ${className}`} data-text={children}>
      <span>{children}</span>
    </Tag>
  );
}
