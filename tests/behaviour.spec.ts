import { expect, test, type Page } from "@playwright/test";
import { categories, featured, projects } from "../data/projects";
import { profile } from "../data/resume";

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

test("the full skills list opens and closes", async ({ page }) => {
  await page.goto("/");
  const hidden = page.locator("#all-skills dt").first();
  const toggle = page.getByRole("button", { name: /View all \d+ skills/ });
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(hidden).toBeHidden();
  await toggle.click();
  await expect(hidden).toBeVisible();

  const less = page.getByRole("button", { name: "Show fewer" });
  await expect(less).toHaveAttribute("aria-expanded", "true");
  await less.click();
  await expect(hidden).toBeHidden();
});

const names = (ids: readonly string[]) =>
  ids.map((id) => projects.find((project) => project.id === id)!.name);
const cardTitles = (page: Page) => page.locator("#projects > ul > li:visible h3");

test("View all shows the other projects in place, and Show featured puts them away", async ({
  page,
}) => {
  // Without this, Playwright's own smooth scrolling is measured as well.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(cardTitles(page)).toHaveText(names(featured));

  const toggle = page.getByRole("button", { name: /View all \d+ projects/ });
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.scrollIntoViewIfNeeded();
  const before = await page.evaluate(() => scrollY);
  await toggle.click();
  await expect(cardTitles(page)).toHaveCount(projects.length);
  expect(new URL(page.url()).hash).toBe("");
  // The page stays where it was, and the keyboard goes on to the new cards.
  expect(Math.abs((await page.evaluate(() => scrollY)) - before)).toBeLessThan(120);
  await expect(
    page.getByRole("button", { name: "View details of Mirador AI" }),
  ).toBeFocused();

  const less = page.getByRole("button", { name: "Show featured only" });
  await expect(less).toHaveAttribute("aria-expanded", "true");
  await less.click();
  await expect(cardTitles(page)).toHaveText(names(featured));
  await expect(page.locator("#projects-title")).toBeInViewport();
  await expect(
    page.getByRole("button", { name: "View details of Beetloop" }),
  ).toBeFocused();
});

test("each filter shows its own projects", async ({ page }) => {
  await page.goto("/");
  const filters = page.getByRole("group", { name: "Filter projects by category" });
  await expect(filters.getByRole("button")).toHaveText(
    ["All", ...categories].map((name) => new RegExp(`^${name}\\s*\\d+$`)),
  );

  for (const name of ["All", ...categories]) {
    const expected = projects.filter(
      (project) =>
        name === "All" || (project.categories as readonly string[]).includes(name),
    );
    const filter = filters.getByRole("button", { name: new RegExp(`^${name}`) });
    await filter.click();
    await expect(filter).toHaveAttribute("aria-pressed", "true");
    await expect(filters.locator('[aria-pressed="true"]')).toHaveCount(1);
    await expect(filter).toContainText(String(expected.length));
    await expect(cardTitles(page)).toHaveCount(expected.length);
    expect((await cardTitles(page).allTextContents()).sort()).toEqual(
      expected.map((project) => project.name).sort(),
    );
    await expect(page.locator("#projects-title")).toHaveText(`${name} projects`);
    await expect(page.locator("#projects > [role=status]")).toHaveText(
      `Showing ${expected.length} projects.`,
    );
  }
});

test("a project card opens its details, and you can page through them", async ({
  page,
}) => {
  await page.goto("/");
  const order = names(featured);
  // Anywhere on the card works, not only the button.
  const card = page.locator("#projects > ul > li", { hasText: projects[0].summary });
  await card.click({ position: { x: 24, y: 24 } });
  const dialog = page.getByRole("dialog");
  const showing = (i: number) =>
    expect(dialog.getByRole("heading", { name: order[i] })).toBeVisible();

  await showing(0);
  await expect(dialog).toHaveAccessibleName(order[0]);
  await expect(dialog.getByText("Current project")).toBeVisible();
  await dialog.getByRole("button", { name: "Next project" }).click();
  await showing(1);
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("ArrowLeft");
  await showing(order.length - 1);
  await expect(dialog.getByText("6 of 6")).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(
    page.getByRole("button", { name: "View details of Beetloop" }),
  ).toBeFocused();
});

test("all 18 projects open from their own card", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: /View all \d+ projects/ }).click();
  const dialog = page.getByRole("dialog");
  for (const { name, description } of projects) {
    await page
      .getByRole("button", { name: `View details of ${name}`, exact: true })
      .click();
    await expect(dialog).toHaveAccessibleName(name);
    await expect(dialog.getByText(description)).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  }
});

test("details open at the top, and paging survives a focused link", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 375, height: 620 });
  await page.goto("/");
  const dialog = page.getByRole("dialog");
  const open = (name: string) =>
    page.getByRole("button", { name: `View details of ${name}` }).click();

  for (const name of ["TalentFlow AI", "Vigilon", "Beetloop"]) {
    await open(name);
    const close = dialog.getByRole("button", { name: "Close" });
    await expect(close).toBeInViewport({ ratio: 1 });
    await expect(close).toBeFocused();
    expect(await dialog.evaluate((el) => el.scrollTop)).toBe(0);
    // The next one has to open at the top even if this one was read to the end.
    await dialog.evaluate((el) => el.scrollTo(0, el.scrollHeight));
    await page.keyboard.press("Escape");
  }

  await open("TalentFlow AI");
  await dialog.getByRole("link", { name: /Open TalentFlow AI/ }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(dialog).toHaveAccessibleName("AI Attendance & PPE Detection");
  await page.keyboard.press("ArrowRight");
  await expect(dialog).toHaveAccessibleName("Studyplaze");
});

test("project links are real and open in a new tab", async ({ page }) => {
  await page.goto("/");
  const links = page.locator("#projects article a");
  await expect(links).toHaveCount(2);
  expect(
    await links.evaluateAll((all) => all.map((a) => a.getAttribute("href"))),
  ).toEqual([
    "https://talentflow-interview-ai.netlify.app/",
    "https://github.com/selva-personal/talentflow-ai",
  ]);
  for (const link of await links.all()) {
    await expect(link).toHaveAttribute("target", "_blank");
  }
});

test("a picture shimmers until it has loaded", async ({ page }) => {
  let release = () => {};
  const held = new Promise<void>((resolve) => (release = resolve));
  await page.route(/_next\/image.*beetloop/, async (route) => {
    await held;
    await route.continue();
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const frame = page.locator("#projects > ul > li").first().locator("div").first();
  await frame.scrollIntoViewIfNeeded();
  await expect(frame).toHaveClass(/skeleton/);
  release();
  await expect(frame).not.toHaveClass(/skeleton/);
});

test.describe("WhatsApp", () => {
  const expected = {
    origin: "https://wa.me",
    pathname: "/918248941687",
    text: "Hi Selvakumar, I visited your portfolio and would like to discuss a project opportunity.",
  };
  const check = async (link: ReturnType<Page["getByRole"]>) => {
    const url = new URL((await link.getAttribute("href"))!);
    expect({
      origin: url.origin,
      pathname: url.pathname,
      text: url.searchParams.get("text"),
    }).toEqual(expected);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", /noreferrer|noopener/);
  };

  test("the floating button is always there and opens the chat in a new tab", async ({
    page,
    context,
  }) => {
    await page.goto("/");
    const address = page.url();
    const link = page
      .getByRole("complementary", { name: "WhatsApp" })
      .getByRole("link", { name: /Chat on WhatsApp/ });
    await check(link);
    for (const section of ["#home", "#projects", "#experience", "#contact"]) {
      await page.locator(section).scrollIntoViewIfNeeded();
      await expect(link).toBeInViewport({ ratio: 1 });
    }

    // Answered here, so the test sends nothing to WhatsApp.
    await context.route(/wa\.me/, (route) =>
      route.fulfill({ contentType: "text/html", body: "<title>chat</title>" }),
    );
    const opened = context.waitForEvent("page");
    await link.click();
    const chat = await opened;
    await chat.waitForURL(/wa\.me\/918248941687/);
    expect(page.url()).toBe(address);
  });

  test("the contact section and the contact dialog offer it too", async ({ page }) => {
    await page.goto("/");
    const contact = page.locator("#contact");
    await check(
      contact.getByRole("link", { name: /Let\u2019s Discuss Your Project/ }),
    );
    await expect(contact).toContainText(profile.whatsapp.display);

    await page.getByRole("button", { name: "Say hello" }).click();
    const dialog = page.getByRole("dialog");
    await check(dialog.getByRole("link", { name: /Chat on WhatsApp/ }));
    await expect(dialog).toContainText("+91 8248941687");
  });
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
