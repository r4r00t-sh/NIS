"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { frameOffset, loadGsap, MOTION_EVENT, useScrollExperience } from "@/lib/motion";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const scrollOn = useScrollExperience();

  useEffect(() => {
    if (!scrollOn) return;
    let cancelled = false;
    let lenis: InstanceType<typeof import("lenis").default> | null = null;

    (async () => {
      const [{ default: Lenis }, { gsap, ScrollTrigger }] = await Promise.all([
        import("lenis"),
        loadGsap(),
      ]);
      if (cancelled) return;
      document.documentElement.classList.add("lenis-on");
      (window as Window & { __lenis?: typeof lenis }).__lenis = null;
      lenis = new Lenis({
        duration: 0.85,
        easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
        smoothWheel: true,
      });
      const instance = lenis;
      (window as Window & { __lenis?: typeof instance }).__lenis = instance;
      instance.on("scroll", () => ScrollTrigger.update());
      const tick = (time: number) => {
        instance.raf(time * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      (instance as { _tick?: (t: number) => void })._tick = tick;

      const onClick = (event: MouseEvent) => {
        const target = (event.target as HTMLElement).closest("a[href*='#']");
        if (!target || !lenis) return;
        const href = target.getAttribute("href");
        if (!href) return;
        const hash = href.includes("#") ? href.slice(href.indexOf("#")) : "";
        if (!hash || hash === "#") return;
        if (href.startsWith("http") && !href.startsWith(window.location.origin)) return;
        const path = href.startsWith("#") ? window.location.pathname : href.split("#")[0] || window.location.pathname;
        if (path !== window.location.pathname && path !== "") return;
        const el = document.querySelector(hash);
        if (!el) return;
        event.preventDefault();
        lenis.scrollTo(el as HTMLElement, { offset: -frameOffset() });
      };
      document.addEventListener("click", onClick);
      (lenis as { _onClick?: (e: MouseEvent) => void })._onClick = onClick;
    })();

    const onMotion = () => {
      import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => ScrollTrigger.refresh());
    };
    window.addEventListener(MOTION_EVENT, onMotion);

    return () => {
      cancelled = true;
      window.removeEventListener(MOTION_EVENT, onMotion);
      const click = (lenis as { _onClick?: (e: MouseEvent) => void } | null)?._onClick;
      if (click) document.removeEventListener("click", click);
      const tick = (lenis as { _tick?: (t: number) => void } | null)?._tick;
      if (tick) {
        import("gsap").then(({ default: gsap }) => gsap.ticker.remove(tick));
      }
      lenis?.destroy();
      (window as Window & { __lenis?: unknown }).__lenis = undefined;
      document.documentElement.classList.remove("lenis-on");
      import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      });
    };
  }, [scrollOn, pathname]);

  useEffect(() => {
    if (!scrollOn) return;
    const hash = window.location.hash;
    if (!hash) return;
    const id = window.requestAnimationFrame(() => {
      const el = document.querySelector(hash);
      el?.scrollIntoView({ block: "start" });
    });
    return () => window.cancelAnimationFrame(id);
  }, [pathname, scrollOn]);

  return children;
}
