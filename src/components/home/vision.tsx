"use client";

import { useEffect, useRef, useState } from "react";
import { company } from "@/content/company";

export function Vision() {
  const list = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = list.current;
    if (!root) return;
    const items = Array.from(root.querySelectorAll("li"));
    const onScroll = () => {
      const center = window.innerHeight / 2;
      let best = 0;
      let dist = Infinity;
      items.forEach((item, index) => {
        const rect = item.getBoundingClientRect();
        const mid = rect.top + rect.height / 2;
        const d = Math.abs(mid - center);
        if (d < dist) {
          dist = d;
          best = index;
        }
      });
      setActive(best);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="vision" data-theme="light" className="vision">
      <div className="vision__left">
        <p className="eyebrow text-pine-700">05 / Vision</p>
        <h2 className="type-section mt-5 max-w-[22ch]">{company.vision}</h2>
      </div>
      <div className="vision__right">
        <p className="max-w-[48ch] text-text-600">{company.mission}</p>
        <ul ref={list} className="mt-8 space-y-5">
          {company.missionPoints.map((point, index) => (
            <li key={point + index} className={index === active ? "is-active" : ""}>
              <span className={index === active ? "mark" : ""}>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
