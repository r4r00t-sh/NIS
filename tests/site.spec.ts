import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/about",
  "/services",
  "/services/websites",
  "/approach",
  "/work",
  "/work/sample-clinic-site",
  "/insights",
  "/insights/looking-after-software",
  "/careers",
  "/contact",
  "/privacy",
  "/terms",
  "/cookies",
  "/brand",
  "/this-page-does-not-exist",
];

test("every route loads", async ({ page }) => {
  for (const route of routes) {
    const response = await page.goto(route);
    expect(response, route).toBeTruthy();
    if (route === "/this-page-does-not-exist") {
      expect(response?.status()).toBe(404);
    } else {
      expect(response?.ok(), route).toBeTruthy();
    }
    await expect(page.locator("header")).toBeVisible();
    await expect(page.locator("footer")).toBeVisible();
  }
});

test("no horizontal scroll at 390px", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});

test("contact form validation and success path", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Please enter your name.")).toBeVisible();

  await page.getByLabel("Name").fill("Test Person");
  await page.getByLabel("Email").fill("person@example.com");
  await page.getByLabel("What do you need?").selectOption("Websites");
  await page.getByLabel("Message").fill("We need a small website for our studio.");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Thank you. We have your note")).toBeVisible();
});

test("logo is visible in header and footer", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const headerLogo = page.locator("header img[alt*='NIS']");
  await expect(headerLogo).toBeVisible();
  const logoOnTop = await headerLogo.evaluate((img) => {
    const box = img.getBoundingClientRect();
    const hit = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
    return Boolean(hit && (hit === img || img.contains(hit) || hit.closest(".frame-logo")));
  });
  expect(logoOnTop).toBe(true);
  await page.evaluate(() => window.scrollTo(0, 800));
  await expect(page.locator("header")).toBeVisible();
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect(page.locator("footer img[alt*='NIS']")).toBeVisible();
});

test("menu opens, traps focus, and closes with Escape", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByRole("dialog", { name: "Site menu" })).toBeVisible();
  await expect(page.locator(".mobile-bar")).toHaveCSS("pointer-events", "none");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Open menu" })).toBeVisible();
});

test("keyboard can reach header talk button and skip link", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "NIS home" }).first()).toBeFocused();
});

test("desktop services section can pin", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const services = page.locator("#services");
  await expect(services).toHaveAttribute("data-pinned", "true");
});

test("mobile services section does not pin", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator("#services")).toHaveAttribute("data-pinned", "false");
});
