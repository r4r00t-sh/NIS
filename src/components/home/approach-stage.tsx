"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { approachContent } from "@/content/approach";
import { loadGsap, tabInset, useScrollExperience } from "@/lib/motion";

export function ApproachStage({ page = false }: { page?: boolean }) {
  const root = useRef<HTMLElement>(null);
  const board = useRef<HTMLDivElement>(null);
  const scrollOn = useScrollExperience();
  const pathname = usePathname();
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const activeRef = useRef(0);

  useEffect(() => {
    if (!scrollOn) return;
    const section = root.current;
    const stage = board.current;
    if (!section || !stage) return;

    let cancelled = false;
    let ctx: { revert: () => void } | undefined;

    (async () => {
      const { gsap, ScrollTrigger } = await loadGsap();
      if (cancelled) return;
      const panels = Array.from(stage.querySelectorAll<HTMLElement>("[data-step]"));

      const show = (index: number, animate: boolean) => {
        const previous = activeRef.current;
        activeRef.current = index;
        setActive(index);
        if (!animate || previous === index) {
          panels.forEach((panel, panelIndex) => {
            gsap.set(panel, {
              opacity: panelIndex === index ? 1 : 0,
              y: panelIndex === index ? 0 : 24,
            });
          });
          return;
        }
        const outgoing = panels[previous];
        const incoming = panels[index];
        if (outgoing) {
          gsap.to(outgoing, { opacity: 0, y: index > previous ? -28 : 28, duration: 0.45, ease: "nis" });
        }
        if (incoming) {
          gsap.fromTo(
            incoming,
            { opacity: 0, y: index > previous ? 28 : -28 },
            { opacity: 1, y: 0, duration: 0.55, ease: "nis" },
          );
        }
      };

      ctx = gsap.context(() => {
        const trigger = ScrollTrigger.create({
          trigger: section,
          pin: true,
          start: () => `top ${tabInset()}px`,
          end: () => `+=${Math.round(window.innerHeight * 2.4)}`,
          scrub: 0.4,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: (self) => {
            section.dataset.pinStart = String(self.start);
            section.dataset.pinEnd = String(self.end);
          },
          onUpdate: (self) => {
            const p = self.progress;
            setProgress(p);
            const next = Math.min(
              panels.length - 1,
              Math.floor(p * panels.length + 0.0001),
            );
            show(next, true);
          },
        });
        section.dataset.pinStart = String(trigger.start);
        section.dataset.pinEnd = String(trigger.end);
        show(0, false);
      }, section);

      const onFocus = (event: FocusEvent) => {
        const target = event.target as HTMLElement;
        const button = target.closest<HTMLElement>("[data-step-jump]");
        if (!button || !section.contains(button)) return;
        const index = Number(button.dataset.stepJump || "0");
        const start = Number(section.dataset.pinStart || 0);
        const end = Number(section.dataset.pinEnd || start + window.innerHeight);
        const y = start + (index / Math.max(1, panels.length - 1)) * (end - start);
        const lenis = (window as Window & { __lenis?: { scrollTo: (t: number, o?: { immediate?: boolean }) => void } }).__lenis;
        if (lenis) lenis.scrollTo(y, { immediate: true });
        else window.scrollTo({ top: y, behavior: "auto" });
        ScrollTrigger.update();
      };
      section.addEventListener("focusin", onFocus);
      (section as HTMLElement & { _onFocus?: (e: FocusEvent) => void })._onFocus = onFocus;
    })();

    return () => {
      cancelled = true;
      const handler = (section as HTMLElement & { _onFocus?: (e: FocusEvent) => void })._onFocus;
      if (handler) section.removeEventListener("focusin", handler);
      ctx?.revert();
    };
  }, [pathname, scrollOn]);

  function goTo(index: number) {
    const section = root.current;
    if (!section || !scrollOn) return;
    const start = Number(section.dataset.pinStart || section.offsetTop);
    const end = Number(section.dataset.pinEnd || start + window.innerHeight);
    const y = start + (index / Math.max(1, approachContent.steps.length - 1)) * (end - start);
    const lenis = (window as Window & { __lenis?: { scrollTo: (t: number) => void } }).__lenis;
    if (lenis) lenis.scrollTo(y);
    else window.scrollTo({ top: y, behavior: "smooth" });
  }

  return (
    <section
      ref={root}
      id={page ? "approach-page" : "approach"}
      data-theme="light"
      className={`approach-stage ${scrollOn ? "is-pinned" : "is-stack"}`}
      data-pinned={scrollOn ? "true" : "false"}
    >
      <div className="approach-stage__index">
        {page ? null : <p className="eyebrow text-pine-700">04 / Approach</p>}
        <h2 className="type-section mt-3">{approachContent.title}</h2>
        <ol className="approach-stage__list">
          {approachContent.steps.map((step, index) => (
            <li key={step.number}>
              <button
                type="button"
                data-step-jump={index}
                className={index === active ? "is-active" : undefined}
                aria-current={index === active ? "step" : undefined}
                onClick={() => goTo(index)}
              >
                <span>{step.number}</span>
                {step.title}
              </button>
            </li>
          ))}
        </ol>
        <div className="approach-stage__meter" aria-hidden="true">
          <span style={{ transform: `scaleY(${progress})` }} />
        </div>
      </div>

      <div ref={board} className="approach-stage__board" aria-live="polite">
        {approachContent.steps.map((step, index) => (
          <article
            key={step.number}
            data-step={index}
            className={index === active ? "is-active" : undefined}
            aria-hidden={scrollOn && index !== active ? true : undefined}
          >
            <p className="approach-stage__num">{step.number}</p>
            <h3 className="type-card mt-4">{step.title}</h3>
            <p className="mt-4 max-w-[36ch] text-lg text-text-600">{step.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
