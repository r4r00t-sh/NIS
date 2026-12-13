"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";

const KEY = "nis-consent";

export function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(KEY);
    const id = window.requestAnimationFrame(() => {
      if (!stored) setVisible(true);
      if (stored === "yes") loadAnalytics();
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  function choose(value: "yes" | "no") {
    window.localStorage.setItem(KEY, value);
    setVisible(false);
    if (value === "yes") loadAnalytics();
  }

  if (!visible) return null;

  return (
    <div
      data-theme="dark"
      className="consent-card fixed left-[calc(var(--frame-side)+12px)] bottom-[calc(var(--frame-bottom)+var(--mobile-bar-h)+12px)] z-[40] max-w-sm rounded-2xl border border-line-dark bg-ink-950 p-4 text-text-on-dark shadow-lg md:bottom-[calc(var(--frame-bottom)+16px)] md:left-[calc(var(--frame-side)+16px)]"
      role="dialog"
      aria-labelledby="cookie-title"
    >
      <p id="cookie-title" className="font-display text-xl font-light">
        A small cookie choice
      </p>
      <p className="mt-2 text-sm leading-relaxed text-text-on-dark-muted">
        We use optional analytics only if you agree. Necessary preference storage stays on either way.{" "}
        <Link href="/cookies" className="link-dark underline underline-offset-2">
          Cookie notice
        </Link>
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          className="min-h-11 rounded-full bg-brand-lime px-4 text-sm font-semibold text-ink-950"
          onClick={() => choose("yes")}
        >
          Allow analytics
        </button>
        <button
          type="button"
          className="min-h-11 rounded-full border border-text-on-dark/60 px-4 text-sm"
          onClick={() => choose("no")}
        >
          No thanks
        </button>
      </div>
    </div>
  );
}

function loadAnalytics() {
  const ga = siteConfig.analytics.ga4Id;
  const plausible = siteConfig.analytics.plausibleDomain;
  if (ga && !document.getElementById("ga4")) {
    const s = document.createElement("script");
    s.id = "ga4";
    s.src = `https://www.googletagmanager.com/gtag/js?id=${ga}`;
    s.async = true;
    document.head.appendChild(s);
    const inline = document.createElement("script");
    inline.id = "ga4-inline";
    inline.text = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ga}');`;
    document.head.appendChild(inline);
  }
  if (plausible && !document.getElementById("plausible")) {
    const s = document.createElement("script");
    s.id = "plausible";
    s.defer = true;
    s.dataset.domain = plausible;
    s.src = "https://plausible.io/js/script.js";
    document.head.appendChild(s);
  }
}
