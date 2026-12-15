import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { projects } from "../data/resume";

async function violations(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
    .analyze();
  return violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`);
}

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
});

test("the page has no detectable violations, with everything open", async ({
  page,
}) => {
  expect(await violations(page)).toEqual([]);
  await page.getByRole("button", { name: /View all \d+ skills/ }).click();
  await page.getByRole("button", { name: /View all \d+ projects/ }).click();
  for (const { name } of projects) {
    await expect(page.getByRole("button", { name: `About ${name}` })).toBeVisible();
  }
  expect(await violations(page)).toEqual([]);
});

test("the dialogs have no detectable violations", async ({ page }) => {
  await page.getByRole("button", { name: "About Beetloop" }).click();
  expect(await violations(page)).toEqual([]);
  await page.keyboard.press("Escape");

  await page.getByRole("button", { name: "Say hello" }).click();
  await page.getByRole("button", { name: "Open in email app" }).click();
  expect(await violations(page)).toEqual([]);
});
