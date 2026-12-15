import { expect, test } from "@playwright/test";
import {
  awards,
  contributions,
  education,
  profile,
  projects,
  roles,
  skillGroups,
  topSkills,
} from "../data/resume";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("has one h1 with the name, beside the portrait and job title", async ({
  page,
}) => {
  const h1 = page.getByRole("heading", { level: 1 });
  await expect(h1).toHaveCount(1);
  await expect(h1).toContainText(profile.name);
  const home = page.locator("#home");
  await expect(home.getByText(profile.titles[0])).toBeVisible();

  const portrait = home.getByRole("img", { name: `Portrait of ${profile.name}` });
  await expect(portrait).toBeVisible();
  expect(
    await portrait.evaluate((img: HTMLImageElement) => img.naturalWidth),
  ).toBeGreaterThan(200);
});

test("the statistics are counted from the resume", async ({ page }) => {
  const stats = page.locator("#home dl");
  await expect(stats).toContainText("6+");
  await expect(stats.locator("dd").nth(1)).toHaveText(String(projects.length));
  await expect(stats.locator("dd").nth(2)).toHaveText(String(awards.length));
});

test("shows every skill, project, role, award and contribution", async ({
  page,
}) => {
  const every: string[] = skillGroups.flatMap((g) => [...g.items]);
  for (const item of every) {
    await expect(page.locator("#all-skills")).toContainText(item);
  }
  await expect(page.locator("#skills li")).toHaveText(
    topSkills.map((skill) => skill.name),
  );
  // The short card labels must still be skills the resume lists.
  for (const { name } of topSkills) {
    expect(every.some((item) => item.startsWith(name)), name).toBe(true);
  }

  const cards = page.locator("#projects h3");
  const details = page.locator("#projects dialog article");
  await expect(details).toHaveCount(projects.length);
  for (const [i, project] of projects.entries()) {
    await expect(cards.filter({ hasText: project.name })).toHaveCount(2);
    await expect(details.nth(i)).toContainText(project.name);
    await expect(details.nth(i)).toContainText(project.description);
  }

  const entries = page.locator("#experience ol > li");
  await expect(entries).toHaveCount(roles.length);
  for (const [i, role] of roles.entries()) {
    for (const text of [role.title, role.company, role.period, ...role.points]) {
      await expect(entries.nth(i)).toContainText(text);
    }
  }
  for (const text of [
    education.degree,
    education.school,
    education.period,
    ...awards,
    ...contributions,
  ]) {
    await expect(page.locator("#experience")).toContainText(text);
  }
});

test("carries nothing over from the sample design or the old resume", async ({
  page,
}) => {
  const body = page.locator("body");
  for (const stray of [
    "HalvexZ",
    "Thodarbu",
    "Drone",
    "OpenCV",
    "15+",
    "100%",
    "100+",
    "March 2020",
    "Full Stack Developer",
  ]) {
    await expect(body).not.toContainText(stray);
  }
});

test("serves the CV, and every link goes where the resume says", async ({
  page,
  request,
}) => {
  const response = await request.get(profile.resumePath);
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/pdf");
  expect((await response.body()).subarray(0, 5).toString()).toBe("%PDF-");

  for (const area of [page.locator("#home"), page.locator("footer")]) {
    await expect(area.getByRole("link", { name: /LinkedIn/ })).toHaveAttribute(
      "href",
      profile.linkedin,
    );
    await expect(area.getByRole("link", { name: /GitHub/ })).toHaveAttribute(
      "href",
      profile.github,
    );
    await expect(area.getByRole("link", { name: "Email" })).toHaveAttribute(
      "href",
      `mailto:${profile.email}`,
    );
  }

  const hrefs = await page
    .locator("a[href]")
    .evaluateAll((links) => links.map((a) => a.getAttribute("href")!));
  for (const href of new Set(hrefs)) {
    if (href.startsWith("#")) {
      await expect(page.locator(href)).toHaveCount(1);
    } else if (href.startsWith("/")) {
      expect((await request.get(href)).status(), href).toBe(200);
    }
  }
});

test("has share metadata, and an unknown address gets the 404 page", async ({
  page,
  request,
}) => {
  await expect(page).toHaveTitle(/Selvakumar/);
  const image = await page
    .locator('meta[property="og:image"]')
    .getAttribute("content");
  expect((await request.get(new URL(image!).pathname)).status()).toBe(200);

  const missing = await page.goto("/nope");
  expect(missing?.status()).toBe(404);
  await page.getByRole("link", { name: /portfolio/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Hello");
});
