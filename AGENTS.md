# Saafigo — Agent Project Guide

> This file is written for AI coding agents. It assumes you know nothing about this project.

---

## Project Overview

**Saafigo** is a multi-page SaaS landing-page website template built with **Astro 6**, **Tailwind CSS v3**, and **TypeScript**. It ships with 22 pre-built pages (2 home variants, about, features, pricing, blog, case studies, integrations, contact, detail pages, and utility pages). It is a static site — there is no backend, no CMS, and no database. All content is stored as TypeScript data files in `src/data/`.

The design uses a light theme with a lime-green accent (`#a9e702`) and includes a complete dark-themed home variant (`/home-two`). All pages are fully responsive across five breakpoints (479px, 767px, 991px, 1280px, 1440px).

---

## Technology Stack

| Layer | Technology | Notes |
|-------|-----------|-------|
| Framework | [Astro](https://astro.build) 6.1.1 | Static site generator, zero client-side JS by default |
| Styling | [Tailwind CSS](https://tailwindcss.com) 3.4.19 | Utility-first CSS with a heavily customized theme |
| Language | TypeScript 5.9.3 | Strict config, extends `astro/tsconfigs/strict` |
| Animations | [GSAP](https://gsap.com) 3.12.5 + ScrollTrigger | Scroll-reveal and page-load animations |
| Build Tool | Astro CLI (Vite under the hood) | Dev server, production build, preview |
| PostCSS | `tailwindcss` + `autoprefixer` | Standard pipeline |
| RSS/Sitemap | `@astrojs/rss`, `@astrojs/sitemap` | Auto-generated at build time |

There is **no frontend framework** (React, Vue, Svelte, etc.) — all interactivity is vanilla JavaScript inside Astro components.

---

## Node Version Requirement

```
>= 18.0.0
```

---

## Build and Development Commands

All commands are run from the project root.

| Command | Action |
|---------|--------|
| `npm install` | Install dependencies |
| `npm run dev` | Start Astro dev server at `http://localhost:4321` |
| `npm run build` | Build the static site to `./dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run check` | Run Astro type checking (`astro check`) |

No other scripts (lint, test, format) are configured.

---

## Project Structure

```
saafigo/
├── public/
│   ├── fonts/              # Self-hosted Roboto (Regular + Medium, TTF)
│   └── images/             # Static images (favicon, OG image, webclip, README preview)
├── scripts/
│   └── convert-to-webp.mjs # Node utility to batch-convert PNG/JPG → WebP
├── src/
│   ├── assets/images/      # ~120+ images processed by Astro (WebP, SVG)
│   ├── components/         # Astro components (.astro)
│   │   ├── about/
│   │   ├── blog/
│   │   ├── case-studies/
│   │   ├── contact/
│   │   ├── features/
│   │   ├── home/           # Light-theme home sections
│   │   ├── home-two/       # Dark-theme home sections
│   │   ├── integrations/
│   │   └── *.astro         # Shared components (Header, Footer, PageHero, etc.)
│   ├── data/               # Static content as TypeScript exports
│   ├── layouts/
│   │   ├── BaseLayout.astro
│   │   ├── PageLayout.astro
│   │   └── DarkPageLayout.astro
│   ├── pages/              # File-based routing
│   ├── styles/
│   │   └── global.css      # Tailwind directives + custom utilities + responsive overrides
│   └── utils/
│       └── imageMap.ts     # Image resolution helpers
├── astro.config.mjs
├── tailwind.config.js
├── postcss.config.cjs
└── tsconfig.json
```

---

## Code Organization & Conventions

### Layout Hierarchy

Every page composes layouts in this order:

1. **`BaseLayout.astro`** — Root `<html>` wrapper. Handles `<head>` SEO (meta, OG, Twitter Card, canonical, font preloads), skip-to-content link, and **global GSAP scroll animations** (`data-fade`, `data-fade-scale`, `data-stagger`).
2. **`PageLayout.astro`** — Light theme. Wraps `BaseLayout` + `Header` + `<main class="p-[16px]">` + `Footer`.
3. **`DarkPageLayout.astro`** — Dark theme. Wraps `BaseLayout` + `HeaderDark` + `<main class="bg-brand-secondary-one">` + `FooterDark`.

Layout props: `title` (required), `description?`, `ogImage?`, `canonicalURL?`.

### Data-Driven Content

**All text, images, and links live in `src/data/*.ts` as exported constants.** Components import these directly. There is no CMS, no markdown, and no content collections.

Key data files:

| File | Export | Purpose |
|------|--------|---------|
| `site.ts` | `site` | Global metadata: name, URL, description, logos, favicon, socials, contact info, copyright |
| `nav.ts` | `nav` | Top navigation links, dropdowns, mega-menu, CTA button |
| `footer.ts` | `footer` | Footer nav links, marquee ticker text |
| `home.ts` | `home` | Hero, company logos, advantages, features, testimonials, blog preview, CTA |
| `about.ts` | `about` | Hero, intro story, awards, fun facts, team, FAQs |
| `features.ts` | `featuresPage` | Hero, intro cards, feature list, advanced features |
| `pricing.ts` | `pricing` | Monthly + annual plans (Basic / Standard / Premium) |
| `blog-posts.ts` | `blogPosts` | 8 blog posts with inline HTML `content`, author info, read time |
| `case-studies.ts` | `caseStudies` | 8 case studies with project overview, gallery, step-by-step |
| `integrations.ts` | `integrationsPage` | 12 integrations with rich detail content |
| `faqs.ts` | `faqs` | Reusable FAQ heading + 6 Q&A pairs |
| `cta.ts` | `cta` | Default CTA heading, subheading, button labels & URLs |
| `contact.ts` | `contact` | Hero text, email, socials, form config (services, budgets) |

### Component Naming & Organization

- **PascalCase** for all component files (e.g., `HeroSection.astro`, `CTASection.astro`).
- Page-specific sections live in subdirectories matching the page slug: `components/home/`, `components/home-two/`, `components/about/`, etc.
- Dark variants suffix with `Dark` (e.g., `HeroSectionDark.astro`).
- Shared components are flat in `components/` (e.g., `Header.astro`, `Footer.astro`, `PageHero.astro`, `FAQSection.astro`).

### Image Handling

Images are resolved through `src/utils/imageMap.ts`:

- `getImageSrc(filename)` — returns the processed Astro asset path for files in `src/assets/images/`, or falls back to `/images/<filename>` (public directory).
- `getImageMeta(filename)` — returns the full `ImageMetadata` object for Astro's `<Image>` component.

All images in `src/assets/images/` are eagerly globbed via `import.meta.glob`. Use these helpers instead of hard-coding paths so that Astro's asset pipeline can optimize them.

**Static images** (favicon, OG image, webclip) live in `public/images/` and are referenced directly.

### Animation Patterns

GSAP is used in two ways:

1. **Global scroll reveals** (in `BaseLayout.astro`):
   - `[data-fade]` — fade up (opacity + translateY)
   - `[data-fade-scale]` — fade + scale in
   - `[data-stagger]` + `[data-stagger-item]` — staggered children fade-up
2. **Page-load / per-component animations** (inline `<script>` inside components):
   - `PageHero.astro` animates the subtitle pill width and heading scale.
   - `HeroSection.astro` animates hero elements on page load.

When adding new scroll-reveal elements, prefer the declarative `data-*` attributes over writing new GSAP scripts.

---

## Tailwind Configuration

`tailwind.config.js` is heavily customized. Key extensions:

- **Colors**: `brand-primary` (`#a9e702`), `brand-secondary-one` (`#0a0119`), `ink-body` (`#626262`), `surface-one` (`#ebeee9`), `border` (`#daddd1`), plus dark-mode tokens.
- **Font sizes**: `hero`, `h1`–`h4`, `body`, `sm`, `label`, `nav`, `stat`, `price`, `marquee` variants.
- **Spacing**: extensive pixel-scale values used as padding/margin utilities (e.g., `pt-100`, `pb-130`).
- **Breakpoints**: custom max-width screens (`max-991`, `max-767`, `max-479`) and min-width screens (`min-992`, `min-1280`, `min-1440`, `min-1920`).
- **Box shadows**: `xs`, `sm`, `md`, `lg`, `nav`, `card`, `focus`.
- **Grid columns**: `hero`, `hero-lg`, `about-intro`, `fun-fact`, `advanced-feat`, `advanced-feat-rev`.
- **Preflight is disabled** (`corePlugins.preflight: false`) — base resets are handled manually in `global.css`.

---

## Global CSS Conventions (`src/styles/global.css`)

- `@font-face` declarations for self-hosted Roboto (400 + 500).
- Tailwind directives (`@tailwind base/components/utilities`).
- `@layer base` resets for `h1`–`h4`, `p`, `a`, `ul`, `img`, `button`.
- `@layer components` utilities:
  - `.main-container` — max-width content wrapper
  - `.section-gap`, `.section-gap-large`, `.section-gap-small`, `.section-gap-xs`
  - `.btn-primary`, `.btn-secondary`, `.btn-link`
  - `.badge`, `.card`, `.card-dark`
  - `.section-label`
  - `.input-field`, `.input-field-alt`, `.input-field-text-area`
  - `.radio-group`, `.radio-label` — custom pill-style radio buttons
- Marquee keyframe animation (`@keyframes marquee`).
- Responsive heading/font-size overrides at 991px, 767px, 479px, 1280px, and 1440px.

When styling new sections, prefer Tailwind utility classes. Use `global.css` only for reusable component patterns or complex responsive behavior that utilities alone cannot express cleanly.

---

## Routing (Pages)

Astro file-based routing in `src/pages/`:

| Route | File | Layout |
|-------|------|--------|
| `/` | `index.astro` | `PageLayout` |
| `/home-two/` | `home-two.astro` | `DarkPageLayout` |
| `/about-us/` | `about-us.astro` | `PageLayout` |
| `/features/` | `features.astro` | `PageLayout` |
| `/pricing/` | `pricing.astro` | `PageLayout` |
| `/blog-grid/` | `blog-grid.astro` | `PageLayout` |
| `/contact-us/` | `contact-us.astro` | `PageLayout` |
| `/integrations/` | `integrations.astro` | `PageLayout` |
| `/case-studies/` | `case-studies.astro` | `PageLayout` |
| `/blog/[slug]/` | `blog/[slug].astro` | `PageLayout` |
| `/blog/author/[slug]/` | `blog/author/[slug].astro` | `PageLayout` |
| `/case-studies/[slug]/` | `case-studies/[slug].astro` | `PageLayout` |
| `/integrations/[slug]/` | `integrations/[slug].astro` | `PageLayout` |
| `/template-info/style-guide/` | `template-info/style-guide.astro` | `PageLayout` |
| `/template-info/changelog/` | `template-info/changelog.astro` | `PageLayout` |
| `/template-info/licenses/` | `template-info/licenses.astro` | `PageLayout` |
| `/user-authentication/sign-in/` | `user-authentication/sign-in.astro` | `PageLayout` |
| `/user-authentication/sign-up/` | `user-authentication/sign-up.astro` | `PageLayout` |
| `/user-authentication/forgot-password/` | `user-authentication/forgot-password.astro` | `PageLayout` |
| `/404` | `404.astro` | `BaseLayout` |
| `/401` | `401.astro` | `BaseLayout` |

Dynamic routes use `getStaticPaths()` and draw from the corresponding data arrays (`blogPosts`, `caseStudies`, `integrations`).

---

## SEO & Meta

- `BaseLayout.astro` injects Open Graph, Twitter Card, canonical, robots, and favicon meta tags for every page.
- Blog post detail pages include Schema.org `Article` JSON-LD structured data.
- Sitemap is auto-generated by `@astrojs/sitemap` at build time.
- RSS feed is available via `@astrojs/rss`.

**Important**: Before deploying, update `site.url` in `src/data/site.ts` and the `site` property in `astro.config.mjs` to the production domain.

---

## Accessibility

- Skip-to-content link is the first focusable element in `BaseLayout`.
- Semantic HTML and ARIA labels are used throughout (e.g., `aria-label` on navigation, sections, and toggles).
- Mobile navigation uses a focus trap and keyboard-dismissible sidebar.
- All buttons and links have visible focus states.
- Color contrast is designed around the brand palette.

---

## Testing

**There is no testing framework configured.** There are no unit tests, integration tests, or end-to-end tests in this project. If you add tests, consider Vitest for unit tests and Playwright for E2E, as they pair well with Astro.

---

## Linting & Formatting

**There is no linter or formatter configured.** There is no ESLint, Prettier, or Biome setup. If you introduce one, ensure its config respects the existing Tailwind class ordering and Astro syntax.

---

## Image Optimization Script

`scripts/convert-to-webp.mjs` is a standalone Node.js utility that:

1. Finds all `.jpg`/`.jpeg`/`.png` files in `src/assets/images/`.
2. Converts them to WebP (quality 85) using Sharp.
3. Deletes the originals.
4. Updates bare filename references in `src/**/*.ts` and `src/**/*.astro` from `.jpg`/`.jpeg`/`.png` to `.webp`.

It intentionally **does not** touch `public/` paths (e.g., `/images/favicon.png`).

To run it:

```bash
node scripts/convert-to-webp.mjs
```

> Note: Sharp and `fast-glob` are not listed as project dependencies. The script assumes they are installed globally or you must install them first.

---

## Security Considerations

- The 401 page (`/401`) is a static password-protected form layout only — it does **not** implement actual authentication or server-side password verification. It is a visual template.
- The sign-in, sign-up, and forgot-password pages are static layouts without backend logic.
- No environment variables are required for the site to build or run. `.env` files are ignored by `.gitignore`.
- All user-facing content comes from static TypeScript data files — there is no SQL, no user input sanitization, and no XSS surface beyond what Astro's templating already escapes.

---

## Adding a New Page

1. Create a new `.astro` file in `src/pages/` (or a subdirectory for nested routes).
2. Import `PageLayout` (or `DarkPageLayout`) and wrap the content.
3. Compose section components from `src/components/` (or create new ones in the appropriate subdirectory).
4. Add page-specific content data to a new or existing file in `src/data/`.
5. If the page needs a breadcrumb hero, reuse `PageHero.astro`.
6. Use `data-fade`, `data-fade-scale`, or `data-stagger` attributes for scroll animations.

---

## Common Pitfalls

- **Do not hard-code image paths** to `src/assets/images/` — always use `getImageSrc()` or `getImageMeta()` so Astro processes them.
- **Do not rename `src/assets/images/` files** without updating the corresponding data files in `src/data/`.
- **Dark theme components are duplicated**, not parameterized. If you modify a shared light component, check whether a `Dark` variant exists and needs a parallel change.
- **Responsive breakpoints in Tailwind are custom** — the project does not use Tailwind's default `sm`, `md`, `lg`, `xl` names. Use the custom screen names (`max-991`, `min-1280`, etc.) or raw pixel breakpoints in CSS.
- **Preflight is disabled** — Tailwind does not normalize browser defaults. Global resets live in `global.css`.
