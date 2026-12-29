"use client";

import { useEffect, useState } from "react";
import { sections } from "@/content/profile";
import { SourcesToggle } from "./SourcesToggle";

/**
 * The security thread: navigation woven down the edge of the page (along the
 * bottom on a phone). Its two discs travel with you and close up as you go,
 * until they agree at the end.
 */
export function Thread() {
  const [active, setActive] = useState(0);

  // If React ever has to redraw the page, it drops the marker the head script set. Put it back.
  useEffect(() => {
    document.documentElement.dataset.js = "";
  }, []);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const line = innerHeight * 0.4;
      const tops = sections.map((s) => document.getElementById(s.id)?.getBoundingClientRect().top ?? 0);
      let index = tops.findLastIndex((top) => top <= line);
      index = Math.max(0, index);
      let progress = index;
      if (index < tops.length - 1) {
        const through = Math.min(1, Math.max(0, (line - tops[index]) / (tops[index + 1] - tops[index])));
        // Rest beside the current name, and travel only near the end of a section.
        const travel = Math.max(0, (through - 0.72) / 0.28);
        progress += travel * travel * (3 - 2 * travel);
      }
      const root = document.documentElement;
      if (scrollY + innerHeight >= root.scrollHeight - 4) {
        index = sections.length - 1;
        progress = index;
      }
      root.style.setProperty("--at", (progress / (sections.length - 1)).toFixed(4));
      setActive(index);
    };
    const request = () => {
      frame ||= requestAnimationFrame(measure);
    };
    measure();
    addEventListener("scroll", request, { passive: true });
    addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", request);
      removeEventListener("resize", request);
    };
  }, []);

  return (
    <nav className="thread" aria-label="Sections">
      <div className="thread-run">
        <span className="thread-line" aria-hidden="true" />
        <span className="thread-marker" aria-hidden="true">
          <i />
          <i />
        </span>
        <ol>
          {sections.map((section, i) => (
            <li key={section.id}>
              <a href={`#${section.id}`} aria-current={i === active ? "location" : undefined}>
                {section.label}
              </a>
            </li>
          ))}
        </ol>
      </div>
      <SourcesToggle className="thread-sources" />
    </nav>
  );
}
