"use client";

import { useEffect, useState } from "react";
import { useFinePointer, usePrefersReducedMotion, useScrollExperience } from "@/lib/motion";

export function CustomCursor() {
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  const desktop = useScrollExperience();
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [label, setLabel] = useState("");
  const [hidden, setHidden] = useState(true);
  const [seen, setSeen] = useState(false);
  const enabled = fine && !reduced && desktop;

  useEffect(() => {
    if (!enabled) return;
    const onMove = (event: MouseEvent) => {
      setSeen(true);
      setPos({ x: event.clientX, y: event.clientY });
      const target = event.target as HTMLElement;
      const view = target.closest("[data-cursor='view']");
      setHidden(Boolean(target.closest("input, textarea, select")));
      setLabel(view ? "View" : "");
    };
    const onLeave = () => setHidden(true);
    const onEnter = () => setHidden(false);
    window.addEventListener("mousemove", onMove);
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
    };
  }, [enabled]);

  if (!enabled || !seen) return null;

  return (
    <div
      className={`custom-cursor ${label ? "is-view" : ""} ${hidden ? "is-hidden" : ""}`}
      style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0)` }}
      aria-hidden="true"
    >
      <span>{label}</span>
    </div>
  );
}
