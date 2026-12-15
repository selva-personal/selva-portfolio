import { expect, test, type Page } from "@playwright/test";
import { profile, projects } from "../data/resume";

test("loads without console errors or failed requests", async ({ page }) => {
  const problems: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error") problems.push(m.text());
  });
  page.on("pageerror", (e) => problems.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) problems.push(`${r.status()} ${r.url()}`);
  });
  await page.goto("/", { waitUntil: "networkidle" });
  expect(problems).toEqual([]);
});

test("navigation reaches each section and marks it", async ({ page }) => {
  await page.goto("/");
  const wide = (page.viewportSize()?.width ?? 0) >= 1024;

  for (const name of ["Skills", "About", "Projects", "Experience", "Contact"]) {
    if (!wide) {
      await page.getByRole("button", { name: "Open menu" }).click();
    }
    const link = page
      .getByRole("navigation", { name: wide ? "Sections" : "Menu" })
      .getByRole("link", { name });
    await link.click();
    if (!wide) await expect(page.locator("#menu")).toBeHidden();

    const heading = page.locator(`#${name.toLowerCase()}-title`);
    await expect(heading).toBeInViewport();
    // Clear of the fixed header.
    await expect
      .poll(async () => (await heading.boundingBox())!.y)
      .toBeGreaterThan(72);
    if (wide) await expect(link).toHaveAttribute("aria-current", "true");
  }
});

test("scrolling moves the highlight too", async ({ page }) => {
  test.skip((page.viewportSize()?.width ?? 0) < 1024, "The bar is wide-screen only");
  await page.goto("/");
  const link = (name: string) =>
    page.getByRole("navigation", { name: "Sections" }).getByRole("link", { name });
  await expect(link("Home")).toHaveAttribute("aria-current", "true");
  await page.mouse.move(400, 400);
  await expect(async () => {
    await page.mouse.wheel(0, 300);
    await expect(link("Projects")).toHaveAttribute("aria-current", "true", {
      timeout: 300,
    });
  }).toPass();
  await expect(async () => {
    await page.mouse.wheel(0, 2000);
    await expect(link("Contact")).toHaveAttribute("aria-current", "true", {
      timeout: 300,
    });
  }).toPass();
});

test("the menu keeps focus, closes with Escape and hands focus back", async ({
  page,
}) => {
  await page.setViewportSize({ width: 800, height: 900 });
  await page.goto("/");
  const open = page.getByRole("button", { name: "Open menu" });
  await open.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#menu")).toBeVisible();
  for (let i = 0; i < 10; i++) {
    await page.keyboard.press("Tab");
    // Focus may leave for the browser's own controls, never for the page.
    const strayed = await page.evaluate(() => {
      const active = document.activeElement;
      return active !== document.body && !active?.closest("#menu");
    });
    expect(strayed).toBe(false);
  }
  await page.keyboard.press("Escape");
  await expect(page.locator("#menu")).toBeHidden();
  await expect(open).toBeFocused();
});

test("the menu and contact buttons work before any script has loaded", async ({
  browser,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 800, height: 900 },
  });
  const page = await context.newPage();
  await page.goto("/");
  test.skip(
    !(await page.evaluate(() => "commandForElement" in HTMLButtonElement.prototype)),
    "This browser version can't open dialogs from HTML",
  );
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.locator("#menu")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Contact me" }).click();
  await expect(page.locator("#contact-dialog")).toBeVisible();
  await context.close();
});

test("the skills and projects lists open and close", async ({ page }) => {
  await page.goto("/");
  for (const [name, hidden] of [
    [/View all \d+ skills/, page.locator("#all-skills dt").first()],
    [
      /View all \d+ projects/,
      page.getByRole("button", { name: `About ${projects[4].name}` }),
    ],
  ] as const) {
    const toggle = page.getByRole("button", { name });
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(hidden).toBeHidden();
    await toggle.click();
    await expect(hidden).toBeVisible();

    const less = page.getByRole("button", { name: "Show fewer" });
    await expect(less).toHaveAttribute("aria-expanded", "true");
    await less.click();
    await expect(hidden).toBeHidden();
  }
});

test("a project card opens its details, and you can page through them", async ({
  page,
}) => {
  await page.goto("/");
  // Anywhere on the card works, not only the arrow.
  const card = page.locator("#projects li", { hasText: projects[0].summary });
  await card.click({ position: { x: 24, y: 24 } });
  const dialog = page.getByRole("dialog");
  const showing = (i: number) =>
    expect(
      dialog.getByRole("heading", { name: projects[i].name }),
    ).toBeVisible();

  await showing(0);
  await expect(dialog).toHaveAccessibleName(projects[0].name);
  await expect(dialog.getByText("Current project")).toBeVisible();
  await dialog.getByRole("button", { name: "Next project" }).click();
  await showing(1);
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("ArrowLeft");
  await showing(projects.length - 1);
  await expect(
    dialog.getByText(`${projects.length} of ${projects.length}`),
  ).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(
    page.getByRole("button", { name: `About ${projects[0].name}` }),
  ).toBeFocused();
});

test("a ring of light follows the mouse, unless motion is reduced", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "Needs a mouse");
  await page.goto("/");
  const hero = page.locator("#home");
  const x = () =>
    hero.evaluate((el) => parseFloat(el.style.getPropertyValue("--x")));
  test.skip(
    !(await page.evaluate(() => matchMedia("(pointer: fine)").matches)),
    "Needs a mouse",
  );

  await page.mouse.move(300, 300);
  await page.mouse.move(500, 320, { steps: 4 });
  await expect(hero).toHaveAttribute("data-lit", "true");
  await expect.poll(x).toBeCloseTo(500, -1);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.mouse.move(700, 320, { steps: 4 });
  await page.waitForTimeout(300);
  expect(await x()).toBeLessThan(520);
});

test.describe("contact form", () => {
  const openForm = async (page: Page, from = "Say hello") => {
    await page.goto("/");
    await page.getByRole("button", { name: from }).click();
    return page.getByRole("form", { name: "Write a message" });
  };

  test("opens from the hero and from the banner, and closes", async ({ page }) => {
    for (const from of ["Contact me", "Say hello"]) {
      await expect(await openForm(page, from)).toBeVisible();
      await page.getByRole("button", { name: "Close", exact: true }).click();
      await expect(page.getByRole("dialog")).toBeHidden();
      await expect(page.getByRole("button", { name: from })).toBeFocused();
    }
  });

  test("points at what is missing", async ({ page }) => {
    const form = await openForm(page);
    await form.getByRole("button", { name: "Open in email app" }).click();

    await expect(form.getByRole("status")).toHaveText(
      "Add your name. Write a message.",
    );
    const name = form.getByLabel("Your name");
    await expect(name).toBeFocused();
    await expect(name).toHaveAttribute("aria-invalid", "true");

    await name.fill("Asha");
    await expect(name).toHaveAttribute("aria-invalid", "false");
    await expect(form.getByLabel("Message")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });

  test("opens a complete draft", async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "Reads the navigation over CDP");
    const form = await openForm(page);
    const cdp = await page.context().newCDPSession(page);
    await cdp.send("Page.enable");
    const draft = new Promise<string>((resolve) =>
      cdp.on("Page.frameRequestedNavigation", (event) => {
        if (event.url.startsWith("mailto:")) resolve(event.url);
      }),
    );

    await form.getByLabel("Senior Software Engineer role").check();
    await form.getByLabel("Your name").fill("Asha & Co");
    await form.getByLabel("Message").fill("Hello,\nare you free to talk?");
    await form.getByRole("button", { name: "Open in email app" }).click();

    const url = new URL(await draft);
    expect(url.pathname).toBe(profile.email);
    expect(url.searchParams.get("subject")).toBe("Senior Software Engineer role");
    expect(url.searchParams.get("body")).toBe(
      "Hello,\r\nare you free to talk?\r\n\r\nAsha & Co",
    );
    await expect(form.getByRole("status")).toContainText("should now have the draft");
  });

  test("copies the message and the address", async ({
    page,
    context,
    browserName,
  }) => {
    test.skip(browserName !== "chromium", "Needs clipboard permissions");
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    const form = await openForm(page);
    const clipboard = () => page.evaluate(() => navigator.clipboard.readText());

    await page.getByRole("button", { name: "Copy address" }).click();
    await expect(page.getByRole("button", { name: "Copied" })).toBeVisible();
    expect(await clipboard()).toBe(profile.email);

    await form.getByLabel("Your name").fill("Asha");
    await form.getByLabel("Message").fill("Hello");
    await form.getByRole("button", { name: "Copy message" }).click();
    await expect(form.getByRole("status")).toContainText("Message copied");
    expect((await clipboard()).replaceAll("\r\n", "\n")).toBe("Hello\n\nAsha");

    await form.getByLabel("Senior Frontend Developer role").check();
    await expect(form.getByRole("status")).toBeEmpty();
    await form.getByRole("button", { name: "Copy message" }).click();
    await expect(form.getByRole("status")).toContainText("Message copied");
    expect((await clipboard()).replaceAll("\r\n", "\n")).toBe(
      "About: Senior Frontend Developer role\n\nHello\n\nAsha",
    );
  });
});
