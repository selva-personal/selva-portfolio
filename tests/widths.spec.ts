import { expect, test } from "@playwright/test";

// Sets its own viewport sizes, so playwright.config.ts runs it in one project.
for (const [width, height] of [
  [320, 640],
  [360, 740],
  [390, 844],
  [600, 960],
  [768, 1024],
  [1024, 768],
  [1280, 720],
  [1366, 650],
  [1440, 900],
  [1672, 941],
  [1920, 1080],
  [2560, 1440],
]) {
  test(`${width}x${height} fits, and nothing covers anything`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    // Measured at rest, not halfway through a transition.
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.getByRole("button", { name: /View all \d+ projects/ }).click();
    await page.getByRole("button", { name: /View all \d+ skills/ }).click();

    expect(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      ),
    ).toBe(0);

    // Text that spills out of its own box.
    const spilled = await page.evaluate(() =>
      [...document.querySelectorAll("#skills li, #projects ul li, nav a, button, dd")]
        .filter((el) => el.clientWidth > 0 && el.scrollWidth > el.clientWidth + 1)
        .map((el) => el.textContent),
    );
    expect(spilled).toEqual([]);

    // Opening the lists scrolled the page.
    await page.evaluate(() => scrollTo(0, 0));
    const home = page.locator("#home");
    const stats = (await home.locator("dl").boundingBox())!;
    const about = (await page.locator("#about").boundingBox())!;
    expect(stats.y + stats.height).toBeLessThanOrEqual(about.y);
    const words = (await home.getByText(/backed by Java/).boundingBox())!;
    const face = (await home.getByRole("img", { name: /Portrait/ }).boundingBox())!;
    if (width >= 768) {
      expect(words.x + words.width).toBeLessThanOrEqual(face.x + 8);
      // The raised hand stays below the menu bar.
      const menu = page.getByRole("navigation", { name: "Sections" });
      const bar = width >= 1024 ? (await menu.boundingBox())! : null;
      expect(face.y).toBeGreaterThanOrEqual(bar ? bar.y + bar.height : 0);
    } else {
      expect(words.y + words.height).toBeLessThanOrEqual(face.y);
    }

    if (width >= 1024) {
      for (const name of ["View my projects", "Download CV"]) {
        await expect(
          page.getByRole("link", { name }).first(),
        ).toBeInViewport({ ratio: 1 });
      }
    }
  });
}
