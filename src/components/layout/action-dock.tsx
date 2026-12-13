"use client";

import { useEffect, useState } from "react";
import { siteConfig, whatsappHref } from "@/config/site";

export function ActionDock({ hidden }: { hidden: boolean }) {
  const [keyboard, setKeyboard] = useState(false);

  useEffect(() => {
    const onFocus = () => {
      const el = document.activeElement;
      const typing = el instanceof HTMLElement && (el.matches("input, textarea, select") || el.isContentEditable);
      setKeyboard(typing);
      document.body.dataset.keyboard = typing ? "true" : "false";
    };
    document.addEventListener("focusin", onFocus);
    document.addEventListener("focusout", onFocus);
    return () => {
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("focusout", onFocus);
    };
  }, []);

  return (
    <div className="action-dock" data-theme="dark" hidden={hidden || keyboard}>
      <span className="frame-notch frame-notch--dock-left" aria-hidden="true" />
      <span className="frame-notch frame-notch--dock-top" aria-hidden="true" />
      <nav aria-label="Quick contact">
        <a href={`tel:${siteConfig.phoneTel}`} aria-label="Call">
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3.2 2.8h2.2l1 2.4-1.4 1a8 8 0 0 0 3.8 3.8l1-1.4 2.4 1v2.2c0 .6-.5 1.1-1.1 1A11 11 0 0 1 2.2 3.9c-.1-.6.4-1.1 1-1.1Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          </svg>
        </a>
        <a href={whatsappHref()} aria-label="WhatsApp">
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M8 2.4a5.4 5.4 0 0 0-4.7 8.1L2.6 13.4l3-.7A5.4 5.4 0 1 0 8 2.4Z" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </a>
        <a href="/contact" aria-label="Talk to us">
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </nav>
    </div>
  );
}
