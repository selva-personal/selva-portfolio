/**
 * The address people and search engines should use. The canonical link, the
 * sitemap, robots.txt, share images and structured data are all built from it.
 * Set NEXT_PUBLIC_SITE_URL to move the site to another domain.
 */
export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ||
    "https://selva-developer-portfolio.netlify.app",
);

export const absolute = (path: string) => new URL(path, siteUrl).href;
