import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";

const base = process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3012";

await mkdir("screenshots", { recursive: true });
const browser = await chromium.launch();

async function prep(page, width, height, path = "/") {
  await page.setViewportSize({ width, height });
  await page.goto(`${base}${path}`, { waitUntil: "networkidle" });
  const decline = page.getByRole("button", { name: "No thanks" });
  if (await decline.count()) await decline.click();
  await page.waitForTimeout(1200);
}

async function shotHome(width, height, prefix) {
  const page = await browser.newPage();
  await prep(page, width, height);
  await page.screenshot({ path: `screenshots/${prefix}-hero.png` });

  await page.locator("#services").scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.screenshot({ path: `screenshots/${prefix}-services-first.png` });

  await page.locator("#services").getByRole("button", { name: "Go to panel 3" }).click();
  await page.waitForTimeout(1400);
  await page.screenshot({ path: `screenshots/${prefix}-services-middle.png` });

  await page.locator("#services").getByRole("button", { name: "Go to panel 5" }).click();
  await page.waitForTimeout(1600);
  await page.screenshot({ path: `screenshots/${prefix}-services-last.png` });

  await page.locator("#approach").scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.screenshot({ path: `screenshots/${prefix}-approach.png` });

  await page.locator("#why").scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.screenshot({ path: `screenshots/${prefix}-why.png` });

  await page.locator("#philosophy").scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.screenshot({ path: `screenshots/${prefix}-philosophy.png` });

  await page.getByRole("button", { name: "Open menu" }).click();
  await page.waitForTimeout(600);
  await page.screenshot({ path: `screenshots/${prefix}-menu-open.png` });
  await page.keyboard.press("Escape");

  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(400);
  await page.screenshot({ path: `screenshots/${prefix}-footer.png` });
  await page.locator(".marquee").scrollIntoViewIfNeeded();
  await page.waitForTimeout(250);
  await page.screenshot({ path: `screenshots/${prefix}-footer-marquee.png` });
  await page.close();
}

await shotHome(1440, 900, "1440");
await shotHome(1920, 1080, "1920");
await shotHome(390, 844, "390");

await browser.close();
console.log("screenshots written");
