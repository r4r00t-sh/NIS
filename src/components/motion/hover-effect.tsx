"use client";

import { cn } from "@/lib/cn";
import { useHoverMotion } from "@/lib/hover";

export function HoverEffect({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const enabled = useHoverMotion();
  return (
    <div className={cn("hover-effect", className)} data-hover={enabled ? "on" : "off"}>
      {children}
    </div>
  );
}
