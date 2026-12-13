"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { TalkButton } from "@/components/layout/talk-button";
import { siteConfig, whatsappHref } from "@/config/site";
import { usePrefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/cn";

export function MobileMenu({
  open,
  origin,
  onClose,
}: {
  open: boolean;
  origin: { x: number; y: number };
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    if (!panel) return;

    const focusables = () =>
      Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );

    const first = focusables()[0];
    first?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusables();
      if (!items.length) return;
      const firstItem = items[0];
      const lastItem = items[items.length - 1];
      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault();
        lastItem.focus();
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault();
        firstItem.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <div
      id="mobile-menu"
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      aria-hidden={!open}
      className={cn("mobile-menu lg:hidden", open ? "is-open" : "", reduced ? "is-reduced" : "")}
      style={
        {
          "--menu-x": `${origin.x}px`,
          "--menu-y": `${origin.y}px`,
        } as React.CSSProperties
      }
    >
      <div className="flex h-full flex-col overflow-y-auto px-[clamp(20px,5vw,40px)] pb-10 pt-24">
        <nav aria-label="Mobile">
          <ol className="space-y-1">
            {siteConfig.nav.map((item, index) => (
              <li key={item.href} className="mobile-menu__item" style={{ "--i": index } as React.CSSProperties}>
                <Link
                  href={item.href}
                  className="flex min-h-14 items-baseline gap-4 py-1 font-display text-[clamp(2.4rem,10vw,4.2rem)] font-light leading-none text-text-on-dark"
                  onClick={onClose}
                >
                  <span className="w-10 font-sans text-sm tracking-[0.08em] text-brand-lime">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-8">
          <TalkButton large />
        </div>

        <div className="mt-8 space-y-2 text-text-on-dark-muted">
          <a className="link-dark block min-h-11" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>
          <a className="link-dark block min-h-11" href={`tel:${siteConfig.phoneTel}`}>
            {siteConfig.phoneDisplay}
          </a>
          <a className="link-dark block min-h-11" href={whatsappHref()}>
            WhatsApp
          </a>
        </div>

        <p className="mt-auto pt-10 font-display text-xl font-light italic text-text-on-dark">
          {siteConfig.tagline}
        </p>
      </div>
    </div>
  );
}
