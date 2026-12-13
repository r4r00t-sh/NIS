"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/motion";

const sheets = [
  { id: "ink", fill: "url(#sheet-ink)", edge: "#0b0f0d", y: 36, phase: 0.2, amp: 16, skew: -8, curl: 18, lift: 0, spec: 0.12 },
  { id: "pine", fill: "url(#sheet-pine)", edge: "#10261f", y: 78, phase: 1.1, amp: 22, skew: 10, curl: -14, lift: 1, spec: 0.1 },
  { id: "deep", fill: "url(#sheet-deep)", edge: "#16382c", y: 118, phase: 2.0, amp: 14, skew: -4, curl: 10, lift: 2, spec: 0.14 },
  { id: "sage", fill: "url(#sheet-sage)", edge: "#8fa57c", y: 162, phase: 0.7, amp: 20, skew: 12, curl: -16, lift: 3, spec: 0.22 },
  { id: "cream", fill: "url(#sheet-cream)", edge: "#d9d0c0", y: 206, phase: 1.7, amp: 18, skew: -11, curl: 12, lift: 4, spec: 0.28 },
  { id: "soft", fill: "url(#sheet-soft)", edge: "#d5e58a", y: 248, phase: 2.6, amp: 24, skew: 6, curl: -20, lift: 5, spec: 0.36 },
  { id: "lime", fill: "url(#sheet-lime)", edge: "#c6e42a", y: 292, phase: 0.4, amp: 19, skew: -7, curl: 16, lift: 6, spec: 0.55 },
  { id: "lime2", fill: "url(#sheet-lime-bright)", edge: "#b7dc22", y: 334, phase: 1.9, amp: 15, skew: 9, curl: -12, lift: 7, spec: 0.62 },
];

export function LayeredSheets() {
  const root = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const node = root.current;
    if (!node || reduced) return;
    const desktop = window.matchMedia("(min-width: 1024px) and (hover: hover)");
    if (!desktop.matches) return;

    const onMove = (event: PointerEvent) => {
      const rect = node.getBoundingClientRect();
      const x = Math.max(-10, Math.min(10, ((event.clientX - rect.left) / rect.width - 0.5) * 20));
      const y = Math.max(-10, Math.min(10, ((event.clientY - rect.top) / rect.height - 0.5) * 16));
      node.style.setProperty("--sheet-x", `${x.toFixed(2)}px`);
      node.style.setProperty("--sheet-y", `${y.toFixed(2)}px`);
    };
    const onScroll = () => {
      const rect = node.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
      node.style.setProperty("--sheet-spread", progress.toFixed(3));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, [reduced]);

  return (
    <div
      ref={root}
      className="layered-sheets"
      aria-hidden="true"
      onPointerEnter={() => {
        if (!reduced) root.current?.classList.add("is-fanned");
      }}
      onPointerLeave={() => root.current?.classList.remove("is-fanned")}
    >
      <span className="layered-sheets__shadow" />
      <div className="layered-sheets__stage">
        <svg viewBox="0 0 720 540" role="presentation">
          <defs>
            <linearGradient id="sheet-ink" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#24302b" />
              <stop offset="1" stopColor="#0b0f0d" />
            </linearGradient>
            <linearGradient id="sheet-pine" x1="0" y1="0" x2="0.85" y2="1">
              <stop offset="0" stopColor="#2a6a54" />
              <stop offset="1" stopColor="#10261f" />
            </linearGradient>
            <linearGradient id="sheet-deep" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#3a7a62" />
              <stop offset="1" stopColor="#16382c" />
            </linearGradient>
            <linearGradient id="sheet-sage" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#e7efd8" />
              <stop offset="1" stopColor="#b7c7a4" />
            </linearGradient>
            <linearGradient id="sheet-cream" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fffdf8" />
              <stop offset="1" stopColor="#e4dccb" />
            </linearGradient>
            <linearGradient id="sheet-soft" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fbffe0" />
              <stop offset="1" stopColor="#e4f3a4" />
            </linearGradient>
            <linearGradient id="sheet-lime" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f7ffc4" />
              <stop offset="0.42" stopColor="#d7fe3c" />
              <stop offset="1" stopColor="#b4d81e" />
            </linearGradient>
            <linearGradient id="sheet-lime-bright" x1="0" y1="0" x2="0.15" y2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.28" stopColor="#f3ff9a" />
              <stop offset="1" stopColor="#c8f02c" />
            </linearGradient>
            <linearGradient id="sheet-spec" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="0.38" stopColor="#ffffff" stopOpacity="0.72" />
              <stop offset="0.7" stopColor="#ffffff" stopOpacity="0.08" />
              <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <filter id="sheet-contact" x="-16%" y="-20%" width="140%" height="160%">
              <feDropShadow dx="-2" dy="8" stdDeviation="5" floodColor="#10261f" floodOpacity="0.28" />
            </filter>
            <filter id="paper-grain">
              <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" />
              <feColorMatrix type="saturate" values="0" />
              <feComponentTransfer>
                <feFuncA type="linear" slope="0.16" />
              </feComponentTransfer>
              <feBlend in="SourceGraphic" mode="multiply" />
            </filter>
          </defs>
          {sheets.map((sheet) => {
            const d = sheetPath(sheet);
            return (
              <g key={sheet.id} className="layered-sheets__sheet" style={{ ["--i" as string]: sheet.lift }}>
                <path d={d} fill="#10261f" opacity="0.18" transform="translate(-3 7)" />
                <path d={d} fill={sheet.fill} filter="url(#sheet-contact)" />
                <path d={d} fill="none" stroke={sheet.edge} strokeWidth="1.2" opacity="0.5" />
                <path d={d} fill="#ffffff" opacity="0.08" filter="url(#paper-grain)" />
                <path d={highlightPath(sheet)} fill="url(#sheet-spec)" opacity={sheet.spec} />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

function sheetPath(sheet: (typeof sheets)[number]) {
  const { y, phase, amp, skew, curl } = sheet;
  const wave = (t: number, scale = 1) => Math.sin(phase + t * Math.PI) * amp * scale;
  const left = 36 + skew;
  const right = 688 + skew * 0.4;
  return `M ${left} ${y + 42 + wave(0.1)}
    C ${120 + skew} ${y - amp + wave(0.3)}, ${210} ${y + 28 + wave(0.8)}, ${300} ${y + 8 + wave(1.2)}
    C ${392} ${y - amp * 0.7 + wave(1.6)}, ${470} ${y + 30 + wave(2.1)}, ${560} ${y + 6 + wave(2.5)}
    C ${630} ${y - curl * 0.4}, ${right - 18} ${y + 18 + curl * 0.3}, ${right} ${y + 40 + curl}
    L ${right - 22} ${y + 86 + curl * 0.45}
    C ${620} ${y + 64 - curl * 0.2}, ${530} ${y + 96 + wave(2.2)}, ${440} ${y + 68 + wave(1.5)}
    C ${340} ${y + 38 + wave(0.9)}, ${250} ${y + 98 + wave(0.4)}, ${150} ${y + 66 + wave(0.2)}
    C ${90} ${y + 46}, ${58} ${y + 74 - curl * 0.2}, ${left - 10} ${y + 52 - curl * 0.35}
    Z`;
}

function highlightPath(sheet: (typeof sheets)[number]) {
  const { y, phase, amp } = sheet;
  const lift = Math.sin(phase) * amp * 0.35;
  return `M 86 ${y + 40}
    C 180 ${y + 8 + lift}, 270 ${y + 34}, 360 ${y + 14 - lift}
    C 460 ${y - 6}, 540 ${y + 28}, 630 ${y + 12}
    C 540 ${y + 30}, 450 ${y + 16}, 350 ${y + 36}
    C 250 ${y + 54}, 160 ${y + 28}, 86 ${y + 40}
    Z`;
}
