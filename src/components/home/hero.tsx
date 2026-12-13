"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { SlabMark } from "@/components/brand/slab-mark";
import { LayeredSheets } from "@/components/home/layered-sheets";
import { company } from "@/content/company";

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = root.current;
    if (!hero) return;

    const fit = () => {
      if (window.innerWidth < 1024) {
        hero.style.removeProperty("--art-width");
        return;
      }
      const lines = [...hero.querySelectorAll<HTMLElement>(".hero__line")];
      let textRight = 0;
      for (const line of lines) {
        const range = document.createRange();
        range.selectNodeContents(line);
        for (const rect of range.getClientRects()) {
          if (rect.width > 2) textRight = Math.max(textRight, rect.right);
        }
      }
      const frameSide = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--frame-side")) || 18;
      const rightEdge = window.innerWidth - frameSide - 28;
      const room = Math.max(180, rightEdge - textRight - 48);
      const target = window.innerWidth * (window.innerWidth >= 1920 ? 0.42 : window.innerWidth >= 1440 ? 0.4 : 0.38);
      let width = Math.min(room, target);
      hero.style.setProperty("--art-width", `${width}px`);
      const art = hero.querySelector<HTMLElement>(".layered-sheets svg");
      if (art) {
        const paintedLeft = art.getBoundingClientRect().left;
        const shortfall = textRight + 48 - paintedLeft;
        if (shortfall > 0) {
          width = Math.max(180, width - shortfall);
          hero.style.setProperty("--art-width", `${width}px`);
        }
      }
    };

    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(hero);
    window.addEventListener("resize", fit);
    document.fonts?.ready.then(fit).catch(() => undefined);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, []);

  return (
    <section ref={root} id="hero" data-theme="light" className="hero">
      <div className="hero__copy">
        <h1 className="hero__title">
          <span className="hero__line">Building technology</span>
          <span className="hero__line">
            that <span className="hero__phrase"><span className="hero__keep">moves<SlabMark /></span><span className="sr-only"> </span>businesses</span>
          </span>
          <span className="hero__line">
            <span className="mark">forward.</span>
          </span>
        </h1>
        <p className="sr-only">{company.headline}</p>
        <Link href="/contact" className="hero__contact">
          <span className="hero__contact-icon" aria-hidden="true">
            <svg viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          Contact us
        </Link>
        <div className="hero__rule" aria-hidden="true" />
        <p className="hero__sub">{company.aboutParagraphs[0]}</p>
        <p className="hero__tagline">{company.taglineLine}</p>
      </div>
      <div className="hero__art">
        <LayeredSheets />
      </div>
      <div className="ticker" aria-hidden="true">
        <div className="ticker__track">
          {[...company.ticker, ...company.ticker, ...company.ticker].map((item, index) => (
            <span key={`${item}-${index}`} className="ticker__item">
              {item}
              <span className="ticker__sep">-</span>
            </span>
          ))}
        </div>
      </div>
      <p className="sr-only">{company.ticker.join(", ")}</p>
    </section>
  );
}
