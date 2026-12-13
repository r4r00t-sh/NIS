"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LogoIcon } from "@/components/brand/logo";
import { usePrefersReducedMotion } from "@/lib/motion";

export function PageWipe() {
  const pathname = usePathname();
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState(false);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (reduced) return;
    const start = window.requestAnimationFrame(() => setActive(true));
    const id = window.setTimeout(() => setActive(false), 500);
    return () => {
      window.cancelAnimationFrame(start);
      window.clearTimeout(id);
    };
  }, [pathname, reduced]);

  if (reduced) return null;

  return (
    <div className={`page-wipe ${active ? "is-active" : ""}`} aria-hidden="true">
      <LogoIcon size={36} />
    </div>
  );
}
