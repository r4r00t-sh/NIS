import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const base = "http://127.0.0.1:3000";
const out = "screenshots/frame";
await mkdir(out, { recursive: true });

const browser = await chromium.launch();
const errors = [];

async function open(width, height) {
  const page = await browser.newPage({ viewport: { width, height } });
  page.on("pageerror", (error) => errors.push(`${width}: ${error.message}`));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(`${width}: ${msg.text()}`);
  });
  await page.goto(base, { waitUntil: "networkidle" });
  const decline = page.getByRole("button", { name: "No thanks" });
  if (await decline.count()) await decline.click();
  await page.waitForTimeout(900);
  return page;
}

const desktop = await open(1440, 900);
const desktopMetrics = await desktop.evaluate(() => {
  const logo = document.querySelector(".frame-logo--full img")?.getBoundingClientRect();
  const talk = document.querySelector(".talk-frame")?.getBoundingClientRect();
  const off = [...document.querySelectorAll(".motion-toggle button")].find((button) => button.textContent === "Off")?.getBoundingClientRect();
  const panel = document.querySelector(".svc-panel")?.getBoundingClientRect();
  const services = document.getElementById("services");
  return {
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    logo: logo ? { top: logo.top, bottom: logo.bottom, width: logo.width } : null,
    talkRight: talk?.right,
    offRight: off?.right,
    client: document.documentElement.clientWidth,
    panel: panel?.width,
    section: services?.clientWidth,
    pinStart: services?.dataset.pinStart,
    pinEnd: services?.dataset.pinEnd,
    frameTop: getComputedStyle(document.documentElement).getPropertyValue("--frame-top"),
  };
});
await desktop.screenshot({ path: `${out}/1440-top.png` });
await desktop.screenshot({ path: `${out}/1440-tab-left.png`, clip: { x: 470, y: 40, width: 120, height: 70 } });
await desktop.screenshot({ path: `${out}/1440-tab-right.png`, clip: { x: 850, y: 40, width: 120, height: 70 } });
await desktop.screenshot({ path: `${out}/1440-window-left.png`, clip: { x: 0, y: 50, width: 90, height: 90 } });
await desktop.screenshot({ path: `${out}/1440-window-right.png`, clip: { x: 1350, y: 50, width: 90, height: 90 } });
await desktop.screenshot({ path: `${out}/1440-motion.png`, clip: { x: 1120, y: 790, width: 320, height: 110 } });

await desktop.evaluate(() => window.scrollTo(0, 980));
await desktop.waitForTimeout(500);
const compact = await desktop.evaluate(() => ({
  compact: document.documentElement.classList.contains("is-compact"),
  frameTop: getComputedStyle(document.documentElement).getPropertyValue("--frame-top"),
  progress: Boolean(document.querySelector(".frame-progress")),
}));
await desktop.screenshot({ path: `${out}/1440-compact.png` });

await desktop.locator("#philosophy").scrollIntoViewIfNeeded();
await desktop.waitForTimeout(600);
const dark = await desktop.evaluate(() => ({
  tone: document.querySelector(".site-frame__tab")?.getAttribute("data-tone"),
  color: getComputedStyle(document.querySelector(".frame-pill")).color,
  background: getComputedStyle(document.querySelector(".site-frame__tab")).backgroundColor,
}));
await desktop.screenshot({ path: `${out}/1440-dark-nav.png` });

await desktop.getByRole("button", { name: "Off" }).click();
await desktop.waitForTimeout(400);
const motionOff = await desktop.evaluate(() => ({
  motion: document.documentElement.dataset.motion,
  stored: localStorage.getItem("nis-motion"),
  pinned: document.querySelectorAll(".is-pinned").length,
  pressed: document.querySelector('.motion-toggle button[aria-pressed="true"]')?.textContent,
}));
await desktop.reload({ waitUntil: "networkidle" });
await desktop.waitForTimeout(700);
const persisted = await desktop.evaluate(() => ({
  motion: document.documentElement.dataset.motion,
  pinned: document.querySelectorAll(".is-pinned").length,
}));
await desktop.getByRole("button", { name: "On" }).click();

const widths = [];
for (const width of [1280, 1728, 1920]) {
  const page = await open(width, 900);
  widths.push(await page.evaluate((w) => ({
    width: w,
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    logoBottom: document.querySelector(".frame-logo--full img, .frame-logo--mobile")?.getBoundingClientRect().bottom,
    frameTop: Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--frame-top")),
    talkRight: document.querySelector(".talk-frame")?.getBoundingClientRect().right,
    client: document.documentElement.clientWidth,
  }), width));
  await page.close();
}

const tablet = await open(820, 1100);
const tabletMetrics = await tablet.evaluate(() => ({
  overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
  menu: Boolean(document.querySelector(".menu-round")),
  pill: getComputedStyle(document.querySelector(".frame-pill")).display,
  dock: getComputedStyle(document.querySelector(".action-dock")).display,
}));
await tablet.screenshot({ path: `${out}/820-top.png` });
await tablet.close();

const mobile = await open(390, 844);
const mobileMetrics = await mobile.evaluate(() => ({
  overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
  frameTop: getComputedStyle(document.documentElement).getPropertyValue("--frame-top"),
  dockHidden: document.querySelector(".action-dock")?.hasAttribute("hidden"),
  dockBottom: document.querySelector(".action-dock")?.getBoundingClientRect().bottom,
}));
await mobile.screenshot({ path: `${out}/390-top.png` });
await mobile.screenshot({ path: `${out}/390-dock.png`, clip: { x: 140, y: 740, width: 250, height: 104 } });
await mobile.getByRole("button", { name: "Open menu" }).click();
await mobile.waitForTimeout(700);
const menu = await mobile.evaluate(() => ({
  open: document.getElementById("site-menu")?.classList.contains("is-open"),
  dockHidden: document.querySelector(".action-dock")?.hasAttribute("hidden"),
  focus: document.activeElement?.textContent?.trim(),
}));
await mobile.screenshot({ path: `${out}/390-menu.png` });
await mobile.keyboard.press("Escape");
await mobile.waitForTimeout(300);
const closed = await mobile.evaluate(() => document.getElementById("site-menu")?.classList.contains("is-open"));
await mobile.locator("input[name='name'], input").first().focus().catch(() => {});
await mobile.evaluate(() => document.querySelector("#contact input")?.focus());
await mobile.waitForTimeout(200);
const keyboard = await mobile.evaluate(() => document.querySelector(".action-dock")?.hasAttribute("hidden"));
await mobile.evaluate(() => window.scrollTo(0, 700));
await mobile.waitForTimeout(300);
await mobile.screenshot({ path: `${out}/390-scrolled.png` });

console.log(JSON.stringify({ desktopMetrics, compact, dark, motionOff, persisted, widths, tabletMetrics, mobileMetrics, menu, closed, keyboard, errors }, null, 2));
await browser.close();
