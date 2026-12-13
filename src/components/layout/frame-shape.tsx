"use client";

import { useEffect, useState } from "react";
import { framePath, type FrameMetrics } from "@/lib/frame-path";

function rootStyle(name: string, value: string) {
  document.documentElement.style.setProperty(name, value);
}

function readMetrics(): FrameMetrics | null {
  const root = document.documentElement;
  const styles = getComputedStyle(root);
  const num = (name: string, fallback: number) => {
    const value = Number.parseFloat(styles.getPropertyValue(name));
    return Number.isFinite(value) ? value : fallback;
  };
  const tab = document.querySelector<HTMLElement>(".site-frame__tab");
  const tabVisible = tab && getComputedStyle(tab).display !== "none";
  const tabRect = tabVisible ? tab.getBoundingClientRect() : null;
  const motion = document.querySelector<HTMLElement>(".site-frame__motion");
  const dock = document.querySelector<HTMLElement>(".action-dock");
  const notchEl =
    motion && getComputedStyle(motion).display !== "none"
      ? motion
      : dock && getComputedStyle(dock).display !== "none" && !dock.hasAttribute("hidden")
        ? dock
        : null;
  const notchRect = notchEl?.getBoundingClientRect();

  return {
    width: window.innerWidth,
    height: window.innerHeight,
    side: num("--frame-side", 12),
    bottom: num("--frame-bottom", 12),
    top: num("--frame-top", 88),
    radius: num("--frame-radius", 32),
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
    const tab = document.querySelector(".site-frame__tab");
    const motion = document.querySelector(".site-frame__motion");
    const dock = document.querySelector(".action-dock");
    if (tab) observer.observe(tab);
    if (motion) observer.observe(motion);
    if (dock) observer.observe(dock);
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, { passive: true });
    const id = window.setInterval(update, 500);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update);
      window.clearInterval(id);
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
