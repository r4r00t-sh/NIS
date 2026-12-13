import { expect, test } from "@playwright/test";

test("mobile frame stays dark at the screen edges while the viewport height changes", async ({ browser }) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 2,
  });
  const page = await context.newPage();
  await page.addInitScript(() => localStorage.setItem("nis-consent", "no"));
  await page.goto("/");

  const heights = [844, 760, 844, 700, 844];
  const scrolls = [0, 400, 1200, 2400];

  for (const height of heights) {
    await page.setViewportSize({ width: 390, height });
    for (const scrollY of scrolls) {
      await page.evaluate((y) => window.scrollTo(0, y), scrollY);
      await page.waitForTimeout(50);
      const result = await page.evaluate(() => {
        const width = window.innerWidth;
        const height = window.innerHeight;
        const points = [
          { x: 4, y: 4 },
          { x: width - 4, y: height - 4 },
        ];
        const header = document.querySelector(".site-frame__top")?.getBoundingClientRect();
        const hole = document.querySelector(".frame-hole")?.getBoundingClientRect();
        return points.map((point) => {
          const hit = document.elementFromPoint(point.x, point.y);
          const headerHit = Boolean(hit?.closest(".site-frame__top, header"));
          const inHeader = Boolean(
            header &&
              point.x >= header.left &&
              point.x <= header.right &&
              point.y >= header.top &&
              point.y <= header.bottom,
          );
          const outsideHole = Boolean(
            hole &&
              (point.x < hole.left || point.x > hole.right || point.y < hole.top || point.y > hole.bottom),
          );
          return {
            point,
            headerHit,
            covered: headerHit || inHeader || outsideHole,
            hit: hit?.className?.toString?.() ?? hit?.nodeName ?? "",
          };
        });
      });

      for (const item of result) {
        expect(item.covered, `${height}px scroll ${scrollY} at ${item.point.x},${item.point.y} hit ${item.hit}`).toBe(true);
      }

      const topHit = await page.evaluate(() => {
        const hit = document.elementFromPoint(4, 4);
        return Boolean(hit?.closest(".site-frame__top, header"));
      });
      expect(topHit).toBe(true);
    }
  }

  await context.close();
});
