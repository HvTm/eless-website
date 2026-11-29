# ELESS — Digital Solutions Website

Arabic (RTL) marketing website for **ELESS**, a digital solutions company in Iraq.
*Effortless — Less Effort, More Efficiency.*

- **Framework:** Next.js 16 (App Router, Turbopack), React 19, TypeScript
- **Styling:** Tailwind CSS v4, brand tokens in `src/app/globals.css`
- **Brand palette:** maroon `#4A0D14` (background), peach `#F6B27A` (main accent, text on it is maroon), cyan `#19D3FF` (secondary accent), warm white `#FFF3EA` (text). Token names are historical: `red` = peach, `sky` = cyan, `white` = warm white, `ink` = maroon.
- **Animation:** Motion (respects `prefers-reduced-motion`)
- **Icons:** Lucide
- **Fonts:** Noto Kufi Arabic (text), Space Grotesk (numbers), Unbounded (brand), self-hosted by `next/font`
- **Backend:** none. The site is fully static. The contact form posts directly from the browser to [Formspree](https://formspree.io).
- **Database / auth:** none.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
npm run lint
npm run typecheck
```

## Environment variables

| Name | Required | Secret | Purpose |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | No on Vercel, yes elsewhere | No | Public URL of the live site, e.g. `https://eless.iq`. Used for canonical URL, Open Graph, `robots.txt` and `sitemap.xml`. On Vercel, the production domain is detected automatically when unset. |

Copy `.env.example` to `.env.local` for local overrides. `.env*` files are git-ignored. The project contains **no secret keys**.

## External services

| Service | Where | Setup needed |
| --- | --- | --- |
| Formspree | `FORMSPREE_ENDPOINT` in `src/lib/site.ts` | Already active. Submissions arrive at the email registered with Formspree. The form ID is public by design; it isn't a secret. To change the form, replace the endpoint. |
| WhatsApp | `PHONES` in `src/lib/site.ts` | None. Links use `https://wa.me/964…`. |

## Deploy on Vercel (recommended)

1. Push this folder to a GitHub repository (see below).
2. In Vercel: **Add New → Project → Import** the repository.
3. Settings (Vercel detects all of these automatically):

   | Setting | Value |
   | --- | --- |
   | Framework Preset | **Next.js** |
   | Root Directory | `./` (or `eless-website` if the repo contains the parent folder) |
   | Install Command | `npm install` (Vercel uses `npm ci` with the lockfile) |
   | Build Command | `next build` (default, or `npm run build`) |
   | Output Directory | default (`.next`), leave empty |
   | Node.js Version | 20.x or 22.x |

4. Environment variables: none required. Optionally set `NEXT_PUBLIC_SITE_URL` once you connect a custom domain.
5. Click **Deploy**. You'll get a public `https://<project>.vercel.app` URL. Add a custom domain under **Settings → Domains**.

No `vercel.json`, rewrites or redirects are needed: the site is a single page whose sections are reached with `#anchors`, and every route is prerendered. Security headers are set in `next.config.ts`.

## Deploy on GitHub Pages (alternative, free)

`.github/workflows/deploy-pages.yml` builds a static export (`STATIC_EXPORT=1`, output in `out/`) on every push to `main` and publishes it.

1. Push to GitHub.
2. Repository **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. The site will be at `https://<user>.github.io/<repo>/`. The workflow sets the base path automatically.

Security headers from `next.config.ts` aren't applied on GitHub Pages, because static hosts can't send custom headers.

## Push to GitHub

```bash
git init            # already done in this folder
git add .
git commit -m "ELESS website"
gh auth login       # or create the repo on github.com
gh repo create eless-website --public --source=. --push
```

## Project structure

```
src/
  app/
    layout.tsx       fonts, SEO metadata, JSON-LD
    page.tsx         section order
    globals.css      brand colours, number system (.num, .section-index), utilities
    icon.svg, apple-icon.png, robots.ts, sitemap.ts
  lib/
    site.ts          ALL editable content: phones, Formspree, nav, services, process, contact-form options
    styles.ts        shared button classes
  components/
    Navbar, Hero, HeroVisual, Services (detail modal), About, Process (timeline),
    WhyEless, CtaBanner, Contact, ContactForm, Footer, WhatsAppFloat, ScrollProgress, MotionProvider
    ui.tsx           Logo/Wordmark, PhoneDigits, copy button, WhatsApp line picker, Reveal, SectionHeading
public/brand/        logo SVG/PNG files (current logo: public/brand/effortless/)
brand-export/        high-resolution logo exports for print and social media
```

## Editing content

- **Phone numbers:** `PHONES` in `src/lib/site.ts`. Enter the local `07…` number; the readable `0772 769 9473` format, `tel:` and `wa.me` links are derived from it.
- **Services, process steps, contact-form business types:** arrays in `src/lib/site.ts`.
- **Numbers in Arabic text:** wrap them in `className="num"` (or use `<PhoneDigits>`). It forces left-to-right order with `unicode-bidi: isolate`, so digits never flip inside RTL text.

## Content rules

No portfolio, invented projects, client names, reviews or statistics. Only real information about ELESS.
