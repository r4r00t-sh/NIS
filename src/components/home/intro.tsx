"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { company } from "@/content/company";
import { loadGsap, useScrollExperience } from "@/lib/motion";

export function Intro() {
  const ref = useRef<HTMLElement>(null);
  const scrollOn = useScrollExperience();
  const words = company.intro.split(" ");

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
        const spans = root.querySelectorAll(".scrub-word");
        gsap.fromTo(
          spans,
          { opacity: 0.25 },
          {
            opacity: 1,
            stagger: 0.04,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top 70%",
              end: "bottom 40%",
              scrub: 0.4,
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

  return (
    <section id="intro" ref={ref} data-theme="light" className="intro">
      <p className="eyebrow text-pine-700">01 / Intro</p>
      <p className="intro__lead type-section mt-6 max-w-[28ch] md:max-w-[32ch]">
        {words.map((word, index) => {
          const markerStart = company.intro.indexOf(company.introMarker);
          const before = company.intro.slice(0, markerStart);
          const wordStart = company.intro.indexOf(word, words.slice(0, index).join(" ").length);
          const inMarker = wordStart >= markerStart && wordStart < markerStart + company.introMarker.length;
          void before;
          return (
            <span key={`${word}-${index}`} className={`scrub-word ${inMarker ? "mark" : ""}`}>
              {word}{" "}
            </span>
          );
        })}
      </p>
      {company.aboutParagraphs.map((paragraph) => (
        <p key={paragraph} className="mt-6 max-w-[62ch] text-text-600">
          {paragraph}
        </p>
      ))}
      <Link href="/about" className="link-light mt-8 inline-flex min-h-11 items-center">
        {company.moreAbout}
      </Link>
    </section>
  );
}
