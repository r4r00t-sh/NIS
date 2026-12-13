"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGroup, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { LogoIcon } from "@/components/brand/logo";
import { ActionDock } from "@/components/layout/action-dock";
import { FrameShape } from "@/components/layout/frame-shape";
import { HoverEffect } from "@/components/motion/hover-effect";
import { LocalClock } from "@/components/layout/local-clock";
import { SiteMenu } from "@/components/layout/site-menu";
import { TextRoll } from "@/components/ui/text-roll";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";
import { useHoverMotion } from "@/lib/hover";
import { usePrefersReducedMotion } from "@/lib/motion";

const spyMap: Record<string, string> = {
  services: "services",
  approach: "approach",
  contact: "contact",
};

export function Header() {
  const pathname = usePathname();
  const reduced = usePrefersReducedMotion();
  const hoverMotion = useHoverMotion();
  const pillRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [compact, setCompact] = useState(false);
  const [tone, setTone] = useState<"light" | "dark">("light");
  const [motionOn, setMotionOn] = useState(true);
  const [spy, setSpy] = useState("");
  const [hovered, setHovered] = useState("");
  const menuBtn = useRef<HTMLButtonElement>(null);
  const [origin, setOrigin] = useState({ x: 0, y: 0 });
  const [mobile, setMobile] = useState(false);

  const closeMenu = useCallback(() => {
    setOpen(false);
    menuBtn.current?.focus();
  }, []);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setOpen(false));
    return () => window.cancelAnimationFrame(id);
  }, [pathname]);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 1023px)");
    const update = () => setMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    document.body.dataset.menuOpen = open ? "true" : "false";
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.dataset.menuOpen = "false";
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onScroll = () => {
      if (window.matchMedia("(max-width: 1023px)").matches) return;
      const scrollY = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setProgress(Math.min(1, scrollY / max));
      const hero = document.getElementById("hero");
      const pastHero = hero ? hero.getBoundingClientRect().bottom < 96 : scrollY > 80;
      setCompact(pastHero);
      document.documentElement.classList.toggle("is-compact", pastHero);

      const pill = pillRef.current;
      const rect = pill?.getBoundingClientRect();
      const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
      const frameTop = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--frame-top")) || 76;
      const samples = rect
        ? [rect.top + rect.height / 2, Math.min(window.innerHeight - 8, frameTop + 10)]
        : [48];
      let dark = false;
      for (const sampleY of samples) {
        const stack = document.elementsFromPoint(x, sampleY);
        let themed: HTMLElement | null = null;
        for (const node of stack) {
          if (!(node instanceof Element) || node.closest(".site-frame, .site-menu")) continue;
          themed = node.closest<HTMLElement>("[data-theme], .theme-dark");
          if (themed?.closest(".site-frame, .site-menu")) themed = null;
          if (themed) break;
          const section = [...document.querySelectorAll<HTMLElement>("[data-theme], .theme-dark")].find((item) => {
            if (item.closest(".site-frame, .site-menu")) return false;
            const box = item.getBoundingClientRect();
            return box.left <= x && box.right >= x && box.top <= sampleY && box.bottom >= sampleY;
          });
          themed = section ?? null;
          break;
        }
        if (themed) {
          dark = themed.dataset.theme === "dark" || themed.classList.contains("theme-dark");
          break;
        }
      }
      setTone(dark ? "dark" : "light");
      setMotionOn(document.documentElement.dataset.motion !== "off" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches);

      if (pathname === "/") {
        const ids = ["services", "approach", "contact"];
        let current = "";
        for (const id of ids) {
          const el = document.getElementById(id);
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.42 && rect.bottom > 120) current = id;
        }
        setSpy(current);
      } else {
        setSpy("");
      }
    };
    onScroll();
    let settle = 0;
    const onScrollSettled = () => {
      onScroll();
      window.clearTimeout(settle);
      settle = window.setTimeout(onScroll, 140);
    };
    window.addEventListener("scroll", onScrollSettled, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("nis-motion", onScroll);
    const timer = window.setInterval(onScroll, 240);
    return () => {
      window.clearTimeout(settle);
      window.clearInterval(timer);
      window.removeEventListener("scroll", onScrollSettled);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("nis-motion", onScroll);
      document.documentElement.classList.remove("is-compact");
    };
  }, [pathname]);

  function toggleMenu() {
    const rect = menuBtn.current?.getBoundingClientRect();
    if (rect) {
      const mobileLayout = window.matchMedia("(max-width: 1023px)").matches;
    const side = mobileLayout ? 0 : Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--frame-side")) || 8;
    const top = mobileLayout ? 0 : document.querySelector(".site-frame__top")?.getBoundingClientRect().height || 64;
    setOrigin({ x: rect.left + rect.width / 2 - side, y: rect.top + rect.height / 2 - top });
    }
    setOpen((value) => !value);
  }

  const activeHref = siteConfig.nav.find((item) => {
    if (pathname === item.href || pathname.startsWith(`${item.href}/`)) return true;
    if (pathname !== "/") return false;
    return spyMap[spy] === item.label.toLowerCase();
  })?.href;

  const markerHref = hovered || activeHref || "";

  return (
    <>
      <header className={cn("site-frame", compact ? "is-compact" : "")} data-theme="dark" data-nav-align={siteConfig.navAlign}>
        <FrameShape />
        <HoverEffect className="site-frame__top">
          <div className="site-frame__cap site-frame__cap--left">
            <FrameLogo />
          </div>

          {mobile ? null : <div className="site-frame__tab">
            <nav
              ref={pillRef}
              className="frame-pill"
              data-tone={tone}
              aria-label="Primary"
              onMouseLeave={() => setHovered("")}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node)) setHovered("");
              }}
              onKeyDown={(event) => {
                if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
                const links = [...(pillRef.current?.querySelectorAll<HTMLAnchorElement>("a") ?? [])];
                const index = links.indexOf(document.activeElement as HTMLAnchorElement);
                if (index < 0) return;
                event.preventDefault();
                const next = event.key === "ArrowRight" ? (index + 1) % links.length : (index - 1 + links.length) % links.length;
                links[next]?.focus();
              }}
            >
              <PillRing pillRef={pillRef} progress={progress} animate={motionOn && !reduced} />
              <LayoutGroup>
                {siteConfig.nav.map((item) => {
                  const marked = markerHref === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn("frame-pill__link", activeHref === item.href ? "is-active" : "")}
                      aria-current={activeHref === item.href ? "page" : undefined}
                      onMouseEnter={() => setHovered(item.href)}
                      onFocus={() => setHovered(item.href)}
                    >
                      {marked && !reduced ? (
                        <motion.span
                          layoutId="nav-blob"
                          className="frame-pill__blob"
                          transition={hoverMotion ? { type: "spring", stiffness: 380, damping: 30 } : { duration: 0 }}
                        />
                      ) : null}
                      {marked && reduced ? <span className="frame-pill__underline" /> : null}
                      <TextRoll>{item.label}</TextRoll>
                      {activeHref === item.href ? <span className="frame-pill__dot" aria-hidden="true" /> : null}
                    </Link>
                  );
                })}
              </LayoutGroup>
            </nav>
          </div>}

          <div className="site-frame__cap site-frame__cap--right">
            {!mobile && siteConfig.status ? (
              <div className="status-chip" tabIndex={0}>
                <span className="status-chip__dot" aria-hidden="true" />
                <LocalClock />
                <span className="status-chip__tip">Local time - Kerala</span>
              </div>
            ) : null}
            <TalkFrame hoverMotion={hoverMotion} />
            <button
              ref={menuBtn}
              type="button"
              className="menu-round"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={toggleMenu}
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <span aria-hidden className={cn("menu-icon", open ? "is-open" : "")}>
                <span />
                <span />
              </span>
            </button>
          </div>
        </HoverEffect>

        {siteConfig.showScrollNotch ? (
          <div className="site-frame__scroll" aria-hidden="true">
            Scroll
          </div>
        ) : null}

        <ActionDock hidden={open} />
      </header>
      <SiteMenu open={open} origin={origin} onClose={closeMenu} />
    </>
  );
}

function PillRing({
  pillRef,
  progress,
  animate,
}: {
  pillRef: React.RefObject<HTMLElement | null>;
  progress: number;
  animate: boolean;
}) {
  const ref = useRef<SVGPathElement>(null);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const [length, setLength] = useState(0);

  useEffect(() => {
    const pill = pillRef.current;
    if (!pill) return;
    const update = () => {
      const rect = pill.getBoundingClientRect();
      setBox({ w: rect.width, h: rect.height });
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(pill);
    return () => observer.disconnect();
  }, [pillRef]);

  useEffect(() => {
    if (!ref.current) return;
    setLength(ref.current.getTotalLength());
  }, [box.w, box.h, animate]);

  if (box.w < 8 || box.h < 8) return null;

  const stroke = 1.5;
  const inset = stroke / 2;
  const radius = Math.max(0, box.h / 2 - inset);
  const left = inset + radius;
  const right = box.w - inset - radius;
  const top = inset;
  const bottom = box.h - inset;
  const d = `M ${left} ${top} H ${right} A ${radius} ${radius} 0 0 1 ${right} ${bottom} H ${left} A ${radius} ${radius} 0 0 1 ${left} ${top} Z`;

  return (
    <svg className="frame-pill__ring" width={box.w} height={box.h} viewBox={`0 0 ${box.w} ${box.h}`} aria-hidden="true">
      <path className="frame-pill__ring-track" d={d} fill="none" strokeWidth={stroke} />
      {animate ? (
        <path
          ref={ref}
          className="frame-pill__ring-progress"
          d={d}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={length || 1}
          strokeDashoffset={length ? length * (1 - progress) : 1}
        />
      ) : (
        <path ref={ref} d={d} fill="none" stroke="none" />
      )}
    </svg>
  );
}

function TalkFrame({ hoverMotion }: { hoverMotion: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);

  return (
    <Link
      ref={ref}
      href="/contact"
      className="talk-frame"
      aria-label="Talk to us"
      onPointerMove={(event) => {
        if (!hoverMotion || event.pointerType !== "mouse") return;
        const node = ref.current;
        if (!node) return;
        const rect = node.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        const dist = Math.hypot(dx, dy) || 1;
        const pull = Math.min(8, dist * 0.18);
        node.style.transform = `translate3d(${((dx / dist) * pull).toFixed(2)}px, ${((dy / dist) * pull).toFixed(2)}px, 0)`;
      }}
      onPointerLeave={() => {
        if (ref.current) ref.current.style.transform = "";
      }}
    >
      <span className="talk-frame__sweep" aria-hidden="true" />
      <span className="talk-frame__icon" aria-hidden="true">
        <svg viewBox="0 0 16 16" fill="none">
          <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <TextRoll>Talk to us</TextRoll>
    </Link>
  );
}

function FrameLogo() {
  return (
    <>
      <Link href="/" className="logo-fade frame-logo frame-logo--mark" aria-label="NIS home">
        <span className="frame-logo__icon">
          <LogoIcon size={30} />
        </span>
        <span className="frame-logo__wordmark-clip">
          <Image
            src="/brand/nis-logo-wordmark.png"
            alt=""
            width={324}
            height={150}
            priority
            className="frame-logo__wordmark"
          />
        </span>
      </Link>
      <Link href="/" className="logo-fade frame-logo frame-logo--mobile" aria-label="NIS home">
        <span className="inline-flex min-h-11 min-w-11 items-center justify-center">
          <LogoIcon size={32} />
        </span>
        <span className="frame-logo__nis">NIS</span>
      </Link>
      <Link href="/" className="logo-fade frame-logo frame-logo--word" aria-label="NIS home">
        <Image
          src="/brand/nis-logo-wordmark.png"
          alt="NIS — Technology. Innovation. Trust."
          width={324}
          height={150}
          priority
          className="frame-logo__word"
        />
      </Link>
      <Link href="/" className="logo-fade frame-logo frame-logo--full" aria-label="NIS home">
        <Image
          src="/brand/nis-logo-full.png"
          alt="NIS — Technology. Innovation. Trust."
          width={590}
          height={199}
          priority
          className="frame-logo__full"
        />
      </Link>
    </>
  );
}
