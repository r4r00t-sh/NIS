"use client";

import { useRef } from "react";
import { useFinePointer, usePrefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/cn";

export function Magnetic({
  children,
  className,
  strength = 0.28,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const fine = useFinePointer();
  const enabled = fine && !reduced;

  return (
    <div
      ref={ref}
      className={cn("inline-flex will-change-transform", className)}
      onMouseMove={(event) => {
        if (!enabled || !ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const x = (event.clientX - rect.left - rect.width / 2) * strength;
        const y = (event.clientY - rect.top - rect.height / 2) * strength;
        ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }}
      onMouseLeave={() => {
        if (!ref.current) return;
        ref.current.style.transform = "translate3d(0, 0, 0)";
      }}
    >
      {children}
    </div>
  );
}
