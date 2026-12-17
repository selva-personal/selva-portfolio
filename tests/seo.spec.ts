import { expect, test } from "@playwright/test";
import { projects } from "../data/projects";
import { awards, education, profile, roles } from "../data/resume";
import { siteUrl } from "../lib/site";

const home = siteUrl.href;

test.describe("search engines", () => {
  test.skip(({ browserName }) => browserName !== "chromium", "Same HTML in every browser");

  test("the HTML carries a title, description, canonical link and share tags", async ({
    request,
  }) => {
    // Read from the server's HTML, which is what a crawler sees first.
    const html = await (await request.get("/")).text();
    const tag = (pattern: RegExp) => {
      const found = [...html.matchAll(pattern)].map((m) => m[1]);
      expect(found, String(pattern)).toHaveLength(1);
      return found[0];
    };
    const meta = (name: string) =>
      tag(new RegExp(`<meta (?:name|property)="${name}" content="([^"]*)"`, "g"));

    const title = tag(/<title>([^<]*)<\/title>/g);
    expect(title).toContain(profile.name);
    expect(title).toContain(profile.titles[0]);
    expect(title.length).toBeLessThanOrEqual(60);
    expect(meta("description").length).toBeGreaterThan(70);
    expect(meta("description").length).toBeLessThanOrEqual(160);
    expect(tag(/<link rel="canonical" href="([^"]*)"/g).replace(/\/$/, "")).toBe(
      siteUrl.origin,
    );
    expect(meta("robots")).toBe("index, follow");
    expect(html).toContain('<html lang="en"');

    for (const name of ["og:title", "og:description", "og:site_name", "og:image:alt", "twitter:title"]) {
      expect(meta(name).length, name).toBeGreaterThan(5);
    }
    expect(meta("og:type")).toBe("website");
    expect(new URL(meta("og:url")).origin).toBe(siteUrl.origin);
    expect(meta("og:image:width")).toBe("1200");
    expect(meta("og:image:height")).toBe("630");
    expect(meta("twitter:card")).toBe("summary_large_image");

    for (const name of ["og:image", "twitter:image"]) {
      const address = new URL(meta(name));
      expect(address.origin).toBe(siteUrl.origin);
      const image = await request.get(address.pathname);
      expect(image.status()).toBe(200);
      expect(image.headers()["content-type"]).toBe("image/jpeg");
      expect((await image.body()).length).toBeLessThan(300_000);
    }
  });

  test("robots.txt allows crawling and points to a valid sitemap", async ({
    request,
  }) => {
    const robots = await request.get("/robots.txt");
    expect(robots.headers()["content-type"]).toContain("text/plain");
    const text = await robots.text();
    expect(text).toMatch(/User-Agent: \*\s+Allow: \//i);
    expect(text).not.toMatch(/Disallow: \S/i);
    expect(text).toContain(`Sitemap: ${home}sitemap.xml`);

    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.headers()["content-type"]).toContain("xml");
    const xml = await sitemap.text();
    expect([...xml.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1])).toEqual([home]);
    const [, image] = xml.match(/<image:loc>([^<]*)</)!;
    expect((await request.get(new URL(image).pathname)).status()).toBe(200);
  });

  test("the structured data matches the resume", async ({ page, request }) => {
    await page.goto("/");
    const blocks = page.locator('script[type="application/ld+json"]');
    await expect(blocks).toHaveCount(1);
    const data = JSON.parse((await blocks.textContent())!);
    expect(data["@context"]).toBe("https://schema.org");

    type Node = Record<string, unknown> & { "@type": string; "@id": string };
    const graph: Node[] = data["@graph"];
    const node = (type: string) => graph.find((n) => n["@type"] === type)!;
    const person = node("Person");
    expect(person).toMatchObject({
      name: profile.name,
      url: home,
      jobTitle: profile.titles[0],
      sameAs: [profile.linkedin, profile.github],
      worksFor: { name: roles[0].company },
      alumniOf: { name: education.school },
      award: [...awards],
    });
    expect((await request.get(new URL(person.image as string).pathname)).status()).toBe(200);
    expect(node("ProfilePage").mainEntity).toEqual({ "@id": person["@id"] });
    expect(node("WebSite").url).toBe(home);
    expect(node("ItemList").numberOfItems).toBe(projects.length);
  });

  test("every image has an alt attribute, and meaningful ones describe themselves", async ({
    page,
  }) => {
    await page.goto("/");
    expect(await page.locator("img:not([alt])").count()).toBe(0);
    for (const area of ["#projects img", "footer img", '[class*="portrait"]']) {
      for (const alt of await page
        .locator(area)
        .evaluateAll((all) => all.map((img) => img.getAttribute("alt")))) {
        expect(alt!.length, area).toBeGreaterThan(10);
      }
    }
  });

  test("the page is sent with its security headers", async ({ request }) => {
    const headers = (await request.get("/")).headers();
    expect(headers["x-frame-options"]).toBe("SAMEORIGIN");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  });

  test("unknown addresses answer 404 and stay out of the index", async ({ request }) => {
    const missing = await request.get("/nope");
    expect(missing.status()).toBe(404);
    expect(await missing.text()).toMatch(/<meta name="robots" content="noindex/);
  });
});
