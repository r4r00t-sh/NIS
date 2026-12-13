function hexToRgb(hex) {
  const value = hex.replace("#", "");
  return [
    parseInt(value.slice(0, 2), 16),
    parseInt(value.slice(2, 4), 16),
    parseInt(value.slice(4, 6), 16),
  ];
}

function luminance([r, g, b]) {
  const toLin = (channel) => {
    const c = channel / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  const [R, G, B] = [toLin(r), toLin(g), toLin(b)];
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
}

function contrast(a, b) {
  const L1 = luminance(hexToRgb(a));
  const L2 = luminance(hexToRgb(b));
  const [light, dark] = L1 > L2 ? [L1, L2] : [L2, L1];
  return (light + 0.05) / (dark + 0.05);
}

const pairs = [
  ["text-900 on cream (hero/intro/vision)", "#161A18", "#F8F6F0"],
  ["text-600 on cream", "#566058", "#F8F6F0"],
  ["pine-700 on cream", "#1F5A47", "#F8F6F0"],
  ["text-900 on sand", "#161A18", "#EEE9DD"],
  ["text-600 on sand", "#566058", "#EEE9DD"],
  ["pine-700 on sand", "#1F5A47", "#EEE9DD"],
  ["text-900 on sage", "#161A18", "#E2EAD6"],
  ["text-600 on sage", "#566058", "#E2EAD6"],
  ["pine-700 on sage", "#1F5A47", "#E2EAD6"],
  ["text-on-dark on pine (services 04 / philosophy / menu)", "#F4F6F0", "#10261F"],
  ["muted on-dark on pine", "#B9C4BC", "#10261F"],
  ["lime on pine (ticks, eyebrows)", "#D7FE3C", "#10261F"],
  ["text-on-dark on ink (services 05 / CTA / footer)", "#F4F6F0", "#0B0F0D"],
  ["muted on-dark on ink", "#B9C4BC", "#0B0F0D"],
  ["lime on ink", "#D7FE3C", "#0B0F0D"],
  ["ink text on lime (CTA, marquee)", "#0B0F0D", "#D7FE3C"],
  ["lime on cream (must fail as text)", "#D7FE3C", "#F8F6F0"],
  ["lime on sand (must fail as text)", "#D7FE3C", "#EEE9DD"],
  ["lime on sage (must fail as text)", "#D7FE3C", "#E2EAD6"],
  ["cream marker lime-soft + text-900", "#161A18", "#EEF9B8"],
  ["nav text-900 on cream tab", "#161A18", "#F8F6F0"],
  ["nav text-on-dark on pine tab", "#F4F6F0", "#10261F"],
  ["nav ink on lime marker blob", "#0B0F0D", "#D7FE3C"],
  ["logo/talk text-on-dark on ink frame", "#F4F6F0", "#0B0F0D"],
];

console.log("NIS contrast report\n");
for (const [label, fg, bg] of pairs) {
  const ratio = contrast(fg, bg);
  const aa = ratio >= 4.5 ? "AA" : ratio >= 3 ? "AA large only" : "fail";
  console.log(`${label.padEnd(56)} ${ratio.toFixed(2)}:1  ${aa}`);
}

console.log("\nService panel crossfade pairs");
const panels = [
  ["01 Websites cream", "#161A18", "#F8F6F0", "#566058"],
  ["02 Software sand", "#161A18", "#EEE9DD", "#566058"],
  ["03 Security sage", "#161A18", "#E2EAD6", "#566058"],
  ["04 Infrastructure pine", "#F4F6F0", "#10261F", "#B9C4BC"],
  ["05 Automation ink", "#F4F6F0", "#0B0F0D", "#B9C4BC"],
];
for (const [label, fg, bg, muted] of panels) {
  console.log(`${label}: body ${contrast(fg, bg).toFixed(2)}:1, muted ${contrast(muted, bg).toFixed(2)}:1`);
}
