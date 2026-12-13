"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const sections = [
  { id: "intro", name: "Intro", index: "01" },
  { id: "services", name: "Services", index: "02" },
  { id: "why", name: "Why NIS", index: "03" },
  { id: "approach", name: "Approach", index: "04" },
  { id: "vision", name: "Vision", index: "05" },
  { id: "audience", name: "People", index: "06" },
  { id: "philosophy", name: "Philosophy", index: "07" },
];

export function SectionRail() {
  const pathname = usePathname();
  const [active, setActive] = useState(sections[0]);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (pathname !== "/") return;
    const nodes = sections
      .map((section) => {
        const el = document.getElementById(section.id);
        return el ? { section, el } : null;
      })
      .filter((item): item is { section: (typeof sections)[number]; el: HTMLElement } => Boolean(item));

    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setProgress(Math.min(1, window.scrollY / max));
      const mid = window.innerHeight * 0.4;
      let current = nodes[0]?.section ?? sections[0];
      for (const node of nodes) {
        const top = node.el.getBoundingClientRect().top;
        if (top <= mid) current = node.section;
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  if (pathname !== "/") return null;

  function jump(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    const lenis = (window as Window & { __lenis?: { scrollTo: (target: HTMLElement, opts?: { offset?: number }) => void } }).__lenis;
    if (lenis) lenis.scrollTo(el, { offset: -96 });
    else el.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpen(false);
  }

  return (
    <aside
      className="section-rail"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button type="button" className="section-rail__trigger" aria-expanded={open} aria-controls="section-rail-list">
        <span className="section-rail__count">{active.index} / 07</span>
        <span className="section-rail__name">{active.name}</span>
      </button>
      <div id="section-rail-list" className={open ? "section-rail__list is-open" : "section-rail__list"}>
        {sections.map((section) => (
          <button key={section.id} type="button" onClick={() => jump(section.id)}>
            <span>{section.index}</span>
            {section.name}
          </button>
        ))}
      </div>
    </aside>
  );
}
