"use client";

import { useEffect, useRef } from "react";
import { philosophyContent } from "@/content/philosophy";
import { loadGsap, useScrollExperience } from "@/lib/motion";

export function Philosophy() {
  const ref = useRef<HTMLElement>(null);
  const scrollOn = useScrollExperience();

  useEffect(() => {
    if (!scrollOn) return;
    const root = ref.current;
    if (!root) return;
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;
    (async () => {
      const { gsap } = await loadGsap();
      if (cancelled) return;
      ctx = gsap.context(() => {
        const lines = root.querySelectorAll(".philo-line");
        gsap.fromTo(
          lines,
          { opacity: 0.28 },
          {
            opacity: 1,
            stagger: 0.2,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top 70%",
              end: "bottom 40%",
              scrub: 0.45,
            },
          },
        );
      }, root);
    })();
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [scrollOn]);

  const title = philosophyContent.title;
  const parts = title.split(philosophyContent.marker);

  return (
    <section id="philosophy" ref={ref} data-theme="dark" className="philosophy theme-dark">
      <p className="eyebrow text-brand-lime">07 / Philosophy</p>
      <h2 className="type-hero mt-5 max-w-[16ch]">
        {parts[0]}
        <span className="mark">{philosophyContent.marker}</span>
        {parts[1]}
      </h2>
      <div className="mt-10 space-y-5">
        {philosophyContent.sentences.map((sentence) => (
          <p key={sentence} className="philo-line type-card max-w-[46ch]">
            {sentence}
          </p>
        ))}
      </div>
    </section>
  );
}
