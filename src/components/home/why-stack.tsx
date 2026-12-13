"use client";

import { useEffect, useRef } from "react";
import { whyContent } from "@/content/why";
import { loadGsap, useScrollExperience } from "@/lib/motion";

export function WhyStack() {
  const root = useRef<HTMLElement>(null);
  const scrollOn = useScrollExperience();

  useEffect(() => {
    if (!scrollOn) return;
    const el = root.current;
    if (!el) return;
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;
    (async () => {
      const { gsap } = await loadGsap();
      if (cancelled) return;
      ctx = gsap.context(() => {
        const cards = el.querySelectorAll<HTMLElement>(".why-card");
        cards.forEach((card, index) => {
          if (index === cards.length - 1) return;
          gsap.to(card, {
            scale: 0.96,
            opacity: 0.72,
            ease: "none",
            scrollTrigger: {
              trigger: cards[index + 1],
              start: "top 80%",
              end: "top 30%",
              scrub: true,
            },
          });
        });
      }, el);
    })();
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [scrollOn]);

  return (
    <section id="why" ref={root} data-theme="light" className="why">
      <div className="why__head">
        <p className="eyebrow text-pine-700">03 / Why NIS</p>
        <h2 className="type-section mt-4 max-w-[12ch]">{whyContent.title}</h2>
      </div>
      <div className="why__cards">
        {whyContent.reasons.map((reason, index) => (
          <article key={reason.number} className="why-card" style={{ zIndex: index + 1 }}>
            <p className="font-display text-5xl font-light">{reason.number}</p>
            <h3 className="type-card mt-4 hidden md:block">{reason.title}</h3>
            <p className="mt-3 hidden text-text-600 md:block">{reason.body}</p>
            <details className="why-acc md:hidden">
              <summary>{reason.title}</summary>
              <p className="mt-2 text-text-600">{reason.body}</p>
            </details>
          </article>
        ))}
      </div>
    </section>
  );
}
