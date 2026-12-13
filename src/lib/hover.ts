"use client";

import { useEffect, useState } from "react";
import { MOTION_EVENT, readMotionPreference } from "@/lib/motion";

export const HOVER_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export const HOVER_MS = {
  press: 200,
  roll: 300,
  contact: 400,
  sheen: 600,
} as const;

export function useHoverMotion() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const hover = window.matchMedia("(hover: hover)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setEnabled(hover.matches && !reduce.matches && readMotionPreference() !== "off");
    };
    update();
    hover.addEventListener("change", update);
    reduce.addEventListener("change", update);
    window.addEventListener(MOTION_EVENT, update);
    return () => {
      hover.removeEventListener("change", update);
      reduce.removeEventListener("change", update);
      window.removeEventListener(MOTION_EVENT, update);
    };
  }, []);

  return enabled;
}
