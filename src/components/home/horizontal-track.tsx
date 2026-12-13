"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { loadGsap, MOTION_EVENT, readMotionPreference, tabInset, useScrollExperience } from "@/lib/motion";

export function HorizontalTrack({
  id,
  children,
  panelCount,
}: {
  id: string;
  children: React.ReactNode;
  panelCount: number;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollOn = useScrollExperience();
  const pathname = usePathname();
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [swipe, setSwipe] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(
      "(max-width: 1023px), (hover: none), (prefers-reduced-motion: reduce)",
    );
    const update = () => setSwipe(media.matches || readMotionPreference() === "off");
    update();
    media.addEventListener("change", update);
    window.addEventListener(MOTION_EVENT, update);
    return () => {
      media.removeEventListener("change", update);
      window.removeEventListener(MOTION_EVENT, update);
    };
  }, []);

  useEffect(() => {
    if (!scrollOn) return;
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    let cancelled = false;
    let ctx: { revert: () => void } | undefined;

    (async () => {
      const { gsap, ScrollTrigger } = await loadGsap();
      if (cancelled) return;
      ctx = gsap.context(() => {
        const panels = Array.from(track.children) as HTMLElement[];
        const viewWidth = () => section.clientWidth || window.innerWidth;
        const sizePanels = () => {
          const width = viewWidth();
          panels.forEach((panel) => {
            panel.style.flexBasis = `${width}px`;
            panel.style.width = `${width}px`;
          });
        };
        sizePanels();
        ScrollTrigger.addEventListener("refreshInit", sizePanels);
        (section as HTMLElement & { _sizePanels?: () => void })._sizePanels = () => {
          ScrollTrigger.removeEventListener("refreshInit", sizePanels);
        };
        const getX = () => -(track.scrollWidth - viewWidth());
        gsap.to(track, {
          x: getX,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            pin: true,
            start: () => `top ${tabInset()}px`,
            scrub: 0.55,
            anticipatePin: 1,
            end: () => `+=${Math.max(1, track.scrollWidth - viewWidth())}`,
            invalidateOnRefresh: true,
            onRefresh: (self) => {
              section.dataset.pinStart = String(self.start);
              section.dataset.pinEnd = String(self.end);
            },
            onUpdate: (self) => {
              setProgress(self.progress);
              setIndex(Math.round(self.progress * (panelCount - 1)));
            },
          },
        });
      }, section);

      const onFocus = (event: FocusEvent) => {
        const target = event.target as HTMLElement;
        const panel = target.closest<HTMLElement>("[data-panel]");
        if (!panel || !section.contains(panel)) return;
        const i = Number(panel.dataset.panel || "0");
        const start = Number(section.dataset.pinStart || section.offsetTop);
        const end = Number(section.dataset.pinEnd || start + Math.max(1, track.scrollWidth - section.clientWidth));
        const y = start + (i / Math.max(1, panelCount - 1)) * (end - start);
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
      (section as HTMLElement & { _sizePanels?: () => void })._sizePanels?.();
      ctx?.revert();
      track.querySelectorAll<HTMLElement>(".svc-panel").forEach((panel) => {
        panel.style.flexBasis = "";
        panel.style.width = "";
      });
    };
  }, [panelCount, pathname, scrollOn]);

  function goTo(i: number) {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    if (!scrollOn) {
      track.children[i]?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
      setIndex(i);
      return;
    }
    const start = Number(section.dataset.pinStart || section.offsetTop);
    const end = Number(section.dataset.pinEnd || start + Math.max(1, track.scrollWidth - section.clientWidth));
    const y = start + (i / Math.max(1, panelCount - 1)) * (end - start);
    const lenis = (window as Window & { __lenis?: { scrollTo: (t: number, o?: { immediate?: boolean }) => void } }).__lenis;
    if (lenis) lenis.scrollTo(y);
    else window.scrollTo({ top: y, behavior: "smooth" });
  }

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`h-track ${scrollOn ? "is-pinned" : swipe ? "is-swipe" : ""}`}
      data-pinned={scrollOn ? "true" : "false"}
    >
      <div ref={trackRef} className="h-track__inner">
        {children}
      </div>
      <div className="h-track__chrome">
        <p className="h-track__hint">{index === 0 ? "Drag or scroll" : "\u00a0"}</p>
        <div className="h-track__dots" role="group" aria-label="Section panels">
          {Array.from({ length: panelCount }).map((_, i) => (
            <button
              key={i}
              type="button"
              className={i === index ? "is-active" : ""}
              aria-label={`Go to panel ${i + 1}`}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
        <span className="h-track__bar" aria-hidden="true">
          <span style={{ transform: `scaleX(${scrollOn ? progress : (index + 1) / panelCount})` }} />
        </span>
      </div>
    </section>
  );
}
