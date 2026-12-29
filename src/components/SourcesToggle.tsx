"use client";

import { useSyncExternalStore } from "react";

const listeners = new Set<() => void>();
const read = () => document.documentElement.dataset.sources === "on";
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

function toggle() {
  const root = document.documentElement;
  // Showing sources reflows the text, so hold the reader's place.
  const anchor = document.elementFromPoint(innerWidth / 2, innerHeight / 2)?.closest("section > *, section");
  const before = anchor?.getBoundingClientRect().top ?? 0;
  if (read()) delete root.dataset.sources;
  else root.dataset.sources = "on";
  if (anchor) window.scrollBy({ top: anchor.getBoundingClientRect().top - before, behavior: "instant" });
  listeners.forEach((listener) => listener());
}

export function SourcesToggle({ className = "" }: { className?: string }) {
  const on = useSyncExternalStore(subscribe, read, () => false);
  return (
    <button type="button" className={`sources-toggle ${className}`} aria-pressed={on} onClick={toggle}>
      <span className="sources-discs" aria-hidden="true" />
      {on ? "Hide sources" : "Show sources"}
    </button>
  );
}
