# Selvakumar, portfolio

Single-page portfolio for Selvakumar, Senior Software Engineer in Chennai. Built with Next.js 15, React 19, TypeScript and Tailwind CSS 4.

Dark navy with violet and blue light: a portrait hero, About and Skills side by side, project cards, experience, and a contact banner. There is no WebGL and no animation library.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Change the content

1. Edit `data/resume.ts`. All jobs, projects, skills, education and awards are there, and the hero's statistics are counted from it.
2. Replace `public/resume/Selvakumar-S-Resume.pdf` with the new PDF, keeping the file name.
3. If the main stack or job title changes, also edit the sentences in `components/hero/Hero.tsx`, `components/About.tsx`, `components/SiteFooter.tsx` and the description in `app/layout.tsx`.

Keep the two in step: the PDF is the source of truth, and the site shouldn't claim anything it doesn't.

### Pictures

| To change | Replace |
| --- | --- |
| Hero portrait | `assets/portrait.webp`: transparent background, cut off at the waist. A photo with another shape also needs new `left` and `width` values in `.portrait`, in `components/hero/hero.module.css` |
| Photo in the contact banner | `assets/leaning.webp`: transparent background, shown on wide screens |
| A project's picture | `assets/<project>.webp`. If it is a real screenshot, add the project's id to `screenshots` in `components/Projects.tsx` |
| Share image | `app/opengraph-image.jpg` (1200 x 630, under 300 KB) and its `.alt.txt` |

Both portraits are real photographs. The background is cut away and the hoodie has a little violet light on its edges; face, skin and hair are as photographed. The project pictures are 3D illustrations, not screenshots, and the project dialog says so.

### Social links

Add a line to `socials` in `components/SocialLinks.tsx`. It appears in the hero, the contact dialog and the footer.

## Where things are

| Path | What it holds |
| --- | --- |
| `data/resume.ts` | Jobs, projects, skills, education, awards and contact details |
| `components/hero/` | The hero: copy, portrait, ring, panel and pointer light |
| `components/` | One file per section, plus the contact and project dialogs |
| `assets/` | Photographs, 3D illustrations and gems |
| `public/icons/` | Skill icons from Devicon (MIT, see `LICENSE.txt` there) |
| `app/globals.css` | Colour and type tokens, panels and buttons |
| `tests/` | Playwright tests |

## Check it

```bash
npm run lint
npx playwright install   # first time only
npm test
```

`npm test` builds the site into `.next-test`, so a running `npm run dev` isn't disturbed. It then runs in the Chrome, Firefox and Safari engines at desktop, tablet and phone sizes, including accessibility checks.

## Search engines

| What | Where |
| --- | --- |
| Title, description, canonical link, Open Graph | `app/layout.tsx` |
| `sitemap.xml` and `robots.txt` | `app/sitemap.ts`, `app/robots.ts` |
| Structured data (person, profile page, projects) | `lib/structured-data.ts`, built from `data/resume.ts` |
| The site's address | `lib/site.ts` |

`tests/seo.spec.ts` checks all of it.

## Deploy

Netlify builds the site with the settings in `netlify.toml`. It is live at https://selva-developer-portfolio.netlify.app.

To move to another domain, set `NEXT_PUBLIC_SITE_URL` (for example `https://example.com`) in Netlify. The canonical link, sitemap, share image and structured data all follow it.

The contact form opens a draft in the visitor's email app. Nothing is sent to or stored on a server.
