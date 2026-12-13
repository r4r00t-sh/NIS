"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SlabArt } from "@/components/brand/slab-art";
import { MotionToggle } from "@/components/layout/motion-toggle";
import { TalkButton } from "@/components/layout/talk-button";
import { company } from "@/content/company";
import { siteConfig, whatsappHref } from "@/config/site";
import { usePrefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/cn";

export function SiteMenu({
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
  const [preview, setPreview] = useState(0);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    if (!panel) return;

    const focusables = () =>
      Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => el.tabIndex !== -1);

    focusables()[0]?.focus();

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

  const current = company.menu[preview];

  return (
    <div
      id="site-menu"
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      aria-hidden={!open}
      className={cn("site-menu", open ? "is-open" : "", reduced ? "is-reduced" : "")}
      style={{ "--menu-x": `${origin.x}px`, "--menu-y": `${origin.y}px` } as React.CSSProperties}
    >
      <div className="site-menu__inner">
        <nav className="site-menu__nav" aria-label="Primary">
          <ol>
            {company.menu.map((item, index) => (
              <li
                key={item.href}
                className="site-menu__item"
                style={{ "--i": index } as React.CSSProperties}
                onMouseEnter={() => setPreview(index)}
              >
                <Link
                  href={item.href}
                  className="site-menu__link"
                  onFocus={() => setPreview(index)}
                  onClick={onClose}
                >
                  <span className="site-menu__num">{String(index + 1).padStart(2, "0")}</span>
                  <span className="site-menu__label">{item.label}</span>
                  <span className="site-menu__stripe" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ol>
        </nav>

        <div className="site-menu__preview">
          <p className="eyebrow text-brand-lime">
            {String(preview + 1).padStart(2, "0")} {current.label}
          </p>
          <p className="mt-4 max-w-[34ch] text-text-on-dark-muted">{current.preview}</p>
          <div className="site-menu__art">
            <SlabArt kind="menu" fit="start" />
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
          <p className="mt-auto pt-10 font-display text-2xl font-light text-text-on-dark">
            {company.taglineLine}
          </p>
        </div>

        <div className="site-menu__mobile-extra">
          <TalkButton large />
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
          <p className="mt-10 font-display text-xl font-light text-text-on-dark">{company.taglineLine}</p>
          <MotionToggle className="mt-6" />
        </div>
      </div>
    </div>
  );
}
