"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { applyMotionPreference, MOTION_EVENT, readMotionPreference, usePrefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/cn";

export function MotionToggle({ className }: { className?: string }) {
  const [motionPref, setMotionPref] = useState<"on" | "off">("on");
  const [toast, setToast] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const sync = () => setMotionPref(readMotionPreference());
    sync();
    window.addEventListener(MOTION_EVENT, sync);
    return () => window.removeEventListener(MOTION_EVENT, sync);
  }, []);

  function choose(value: "on" | "off") {
    applyMotionPreference(value);
    if (value === "off") {
      setToast(true);
      window.setTimeout(() => setToast(false), 1500);
    }
  }

  return (
    <div className={cn("motion-toggle", className)} role="group" aria-label="Motion">
      <span className="motion-toggle__label">Motion:</span>
      <span className="motion-toggle__pill">
        <motion.span
          className="motion-toggle__thumb"
          aria-hidden="true"
          animate={{ x: motionPref === "on" ? 0 : 44 }}
          transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 32 }}
        />
        <button
          type="button"
          aria-pressed={motionPref === "on"}
          className={motionPref === "on" ? "is-active" : undefined}
          onClick={() => choose("on")}
        >
          On
        </button>
        <button
          type="button"
          aria-pressed={motionPref === "off"}
          className={motionPref === "off" ? "is-active" : undefined}
          onClick={() => choose("off")}
        >
          Off
        </button>
      </span>
      {toast ? (
        <span className="motion-toast" role="status">
          Animations paused
        </span>
      ) : null}
    </div>
  );
}
