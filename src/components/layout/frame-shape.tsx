"use client";

import { useEffect, useState } from "react";
import { framePath, type FrameMetrics } from "@/lib/frame-path";

function rootStyle(name: string, value: string) {
  document.documentElement.style.setProperty(name, value);
}

function viewportSize() {
  const root = document.documentElement;
  return {
    width: root.clientWidth || window.innerWidth,
    height: root.clientHeight || window.innerHeight,
  };
}

function readMetrics(): FrameMetrics | null {
  const root = document.documentElement;
  const styles = getComputedStyle(root);
  const num = (name: string, fallback: number) => {
    const value = Number.parseFloat(styles.getPropertyValue(name));
    return Number.isFinite(value) ? value : fallback;
  };
  const mobile = window.matchMedia("(max-width: 1023px)").matches;
  const header = document.querySelector<HTMLElement>(".site-frame__top");
  const headerHeight = header?.getBoundingClientRect().height ?? 0;
  const tab = document.querySelector<HTMLElement>(".site-frame__tab");
  const tabVisible = !mobile && tab && getComputedStyle(tab).display !== "none";
  const tabRect = tabVisible ? tab.getBoundingClientRect() : null;
  const motion = document.querySelector<HTMLElement>(".site-frame__motion");
  const notchEl =
    !mobile && motion && getComputedStyle(motion).display !== "none" ? motion : null;
  const notchRect = notchEl?.getBoundingClientRect();
  const view = viewportSize();

  return {
    width: view.width,
    height: view.height,
    side: num("--frame-side", mobile ? 8 : 12),
    bottom: num("--frame-bottom", mobile ? 8 : 12),
    top: headerHeight > 0 ? headerHeight : num("--frame-top", mobile ? 60 : 88),
    radius: num("--frame-radius", mobile ? 24 : 32),
    notch: num("--notch-radius", 26),
    tabTop: num("--tab-inset", 14),
    tabRadius: num("--tab-radius", 26),
    tabLeft: tabRect ? tabRect.left : null,
    tabRight: tabRect ? tabRect.right : null,
    notchBox: notchRect
      ? { left: notchRect.left, top: notchRect.top, radius: num("--notch-radius", 26) }
      : null,
  };
}

export function FrameShape() {
  const [path, setPath] = useState("");
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const update = () => {
      const metrics = readMetrics();
      if (!metrics) return;
      setSize({ w: metrics.width, h: metrics.height });
      setPath(framePath(metrics));
      if (window.matchMedia("(max-width: 1023px)").matches) {
        rootStyle("--frame-top", `${metrics.top}px`);
      } else {
        document.documentElement.style.removeProperty("--frame-top");
      }
      if (metrics.tabLeft != null && metrics.tabRight != null) {
        rootStyle("--tab-left", `${metrics.tabLeft}px`);
        rootStyle("--tab-width", `${metrics.tabRight - metrics.tabLeft}px`);
      }
      if (metrics.notchBox) {
        rootStyle("--notch-left", `${metrics.notchBox.left}px`);
      } else {
        rootStyle("--notch-left", `${metrics.width}px`);
      }
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(document.documentElement);
    const header = document.querySelector(".site-frame__top");
    const tab = document.querySelector(".site-frame__tab");
    const motion = document.querySelector(".site-frame__motion");
    if (header) observer.observe(header);
    if (tab) observer.observe(tab);
    if (motion) observer.observe(motion);
    window.addEventListener("resize", update);
    window.visualViewport?.addEventListener("resize", update);
    window.visualViewport?.addEventListener("scroll", update);
    const media = window.matchMedia("(max-width: 1023px)");
    media.addEventListener("change", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
      window.visualViewport?.removeEventListener("resize", update);
      window.visualViewport?.removeEventListener("scroll", update);
      media.removeEventListener("change", update);
    };
  }, []);

  if (!path) return null;

  return (
    <svg
      className="frame-shape"
      width={size.w}
      height={size.h}
      viewBox={`0 0 ${size.w} ${size.h}`}
      aria-hidden="true"
    >
      <path d={path} fill="var(--ink-950)" fillRule="evenodd" />
    </svg>
  );
}
