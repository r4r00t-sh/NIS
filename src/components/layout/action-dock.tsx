"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { siteConfig, whatsappHref } from "@/config/site";

export function ActionDock({ hidden }: { hidden: boolean }) {
  const [keyboard, setKeyboard] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [ctaInView, setCtaInView] = useState(false);
  const [artBlocking, setArtBlocking] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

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

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
      const art = document.querySelector(".hero__art");
      if (!art) {
        setArtBlocking(false);
        return;
      }
      const box = art.getBoundingClientRect();
      const dockTop = window.innerHeight - 56 - 12;
      setArtBlocking(box.bottom > dockTop && box.top < window.innerHeight);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const cta = document.getElementById("contact");
    if (!cta) return;
    const observer = new IntersectionObserver(
      ([entry]) => setCtaInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.12 },
    );
    observer.observe(cta);
    return () => observer.disconnect();
  }, []);

  const concealed = hidden || keyboard || ctaInView || !scrolled || artBlocking;

  const dock = (
    <div className="action-dock" data-theme="dark" hidden={concealed}>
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

  if (!mounted) return dock;
  return createPortal(dock, document.body);
}
