import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function TextRoll({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={cn("text-roll", className)}>
      <span className="text-roll__track">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
    </span>
  );
}
