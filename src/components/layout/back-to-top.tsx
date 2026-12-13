"use client";

import { usePrefersReducedMotion } from "@/lib/motion";

export function BackToTop() {
  const reduced = usePrefersReducedMotion();

  return (
    <button
      type="button"
      className="back-to-top relative grid h-[88px] w-[88px] place-items-center rounded-full border border-line-dark text-text-on-dark"
      onClick={() => window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" })}
    >
      <span className="sr-only">Back to top</span>
      <svg viewBox="0 0 88 88" className="back-to-top__ring absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <path id="nis-top-path" d="M44,44 m-32,0 a32,32 0 1,1 64,0 a32,32 0 1,1 -64,0" />
        </defs>
        <text fill="currentColor" fontSize="7.2" letterSpacing="1.4">
          <textPath href="#nis-top-path">TECHNOLOGY - INNOVATION - TRUST -</textPath>
        </text>
      </svg>
      <span aria-hidden="true" className="text-lg leading-none">
        ↑
      </span>
    </button>
  );
}
