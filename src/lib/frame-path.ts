export type FrameMetrics = {
  width: number;
  height: number;
  side: number;
  bottom: number;
  top: number;
  radius: number;
  notch: number;
  tabTop: number;
  tabRadius: number;
  tabLeft: number | null;
  tabRight: number | null;
  notchBox: { left: number; top: number; radius: number } | null;
};

function arc(rx: number, ry: number, sweep: 0 | 1, x: number, y: number) {
  return `A ${rx} ${ry} 0 0 ${sweep} ${x} ${y}`;
}

export function frameCutout(m: FrameMetrics) {
  const s = m.side;
  const b = m.bottom;
  const t = m.top;
  const r = m.radius;
  const n = m.notch;
  const right = m.width - s;
  const floor = m.height - b;
  const hasTab = m.tabLeft != null && m.tabRight != null && m.tabRight > m.tabLeft;
  const tabL = m.tabLeft ?? 0;
  const tabR = m.tabRight ?? 0;
  const tabTop = m.tabTop;
  const tabRds = m.tabRadius;

  const parts: string[] = [];
  parts.push(`M ${s + r} ${t}`);

  if (hasTab) {
    parts.push(`H ${tabL - n}`);
    parts.push(arc(n, n, 0, tabL, t - n));
    parts.push(`V ${tabTop + tabRds}`);
    parts.push(arc(tabRds, tabRds, 1, tabL + tabRds, tabTop));
    parts.push(`H ${tabR - tabRds}`);
    parts.push(arc(tabRds, tabRds, 1, tabR, tabTop + tabRds));
    parts.push(`V ${t - n}`);
    parts.push(arc(n, n, 0, tabR + n, t));
  }

  parts.push(`H ${right - r}`);
  parts.push(arc(r, r, 1, right, t + r));

  if (m.notchBox) {
    const box = m.notchBox;
    const nr = box.radius;
    const notchTop = Math.min(box.top, floor - nr * 2);
    parts.push(`V ${notchTop - nr}`);
    parts.push(arc(nr, nr, 1, right - nr, notchTop));
    parts.push(`H ${box.left + nr}`);
    parts.push(arc(nr, nr, 1, box.left, notchTop + nr));
    parts.push(`V ${floor - nr}`);
    parts.push(arc(nr, nr, 0, box.left - nr, floor));
  } else {
    parts.push(`V ${floor - r}`);
    parts.push(arc(r, r, 1, right - r, floor));
  }

  parts.push(`H ${s + r}`);
  parts.push(arc(r, r, 1, s, floor - r));
  parts.push(`V ${t + r}`);
  parts.push(arc(r, r, 1, s + r, t));
  parts.push("Z");
  return parts.join(" ");
}

export function framePath(m: FrameMetrics) {
  return `M 0 0 H ${m.width} V ${m.height} H 0 Z ${frameCutout(m)}`;
}
