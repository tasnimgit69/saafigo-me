# Saafigo — Modern SaaS Astro Template

A modern, professional SaaS website template built with **Astro 6** and **Tailwind CSS v3**. Includes 22 pre-built pages, fully responsive design, SEO optimization, and accessibility features.

![Saafigo Preview](public/images/doc-image.png)

---

## Features

- **22 Pages** — 2 home variants, about, features, pricing, blog, case studies, integrations, contact + detail pages + utility pages
- **Light Theme** — Clean, professional design with lime-green accent colors and dark section variants
- **Fully Responsive** — Optimized for 5 breakpoints (479px, 767px, 991px, 1280px, 1440px)
- **SEO Ready** — Unique meta tags, Open Graph, Twitter Cards, Schema.org JSON-LD, sitemap
- **Accessible** — Semantic HTML, skip-to-content, aria attributes, keyboard navigation, focus trap support
- **Performance Optimized** — Zero JS bundles, optimized images via Astro `<Image>`, self-hosted fonts, lazy loading
- **Scroll Animations** — GSAP ScrollTrigger reveal-on-scroll effects (fade, scale, stagger)
- **No jQuery** — Pure vanilla JavaScript, no external frameworks
- **Self-Hosted Fonts** — Roboto font family (Regular + Medium), self-hosted (add WOFF2 to `public/fonts/` for best performance)

---

## Pages Included

### Main Pages

- Home V1 ( `/` )
- Home V2 ( `/home-two/` )
- About ( `/about-us/` )
- Pricing ( `/pricing/` )
- Features ( `/features/` )
- Blog ( `/blog-grid/` )
- Contact ( `/contact-us/` )
- Case Studies ( `/case-studies/` )
- Integration ( `/integrations/` )

### Detail Pages

- Blog Post Detail ( `/blog/[slug]` )
- Case Study Detail ( `/case-studies/[slug]` )
- Integration Detail ( `/integrations/[slug]` )
- Blog Author ( `/blog/author/[slug]` )

### Utility Pages

- 404 Not Found
- 401 Password Protected
- Style Guide ( `/template-info/style-guide` )
- Changelog ( `/template-info/changelog` )
- Licenses ( `/template-info/licenses` )

---

## Tech Stack

- [Astro 6](https://astro.build) — Static site generator
- [Tailwind CSS v3](https://tailwindcss.com) — Utility-first CSS
- [TypeScript](https://www.typescriptlang.org) — Type safety
- Vanilla JavaScript — No frameworks

---

## Quick Start

```bash
# Clone the repository
git clone https://github.com/your-username/saafigo.git

# Navigate to the project
cd saafigo

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open [http://localhost:4321](http://localhost:4321) in your browser.

---

## Commands

| Command | Action |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Start dev server at `localhost:4321` |
| `npm run build` | Build production site to `./dist/` |
| `npm run preview` | Preview build locally |
| `npm run check` | Run Astro type checking |

---

## Project Structure

```
saafigo/
├── public/
│   ├── fonts/              # Self-hosted Roboto font files (woff2)
│   ├── images/             # Static images (CSS backgrounds, SVGs)
│   └── webclip.png
├── src/
│   ├── assets/images/      # Optimized images (processed by Astro)
│   ├── components/         # All Astro components (flat structure)
│   ├── data/               # Static content data files (TypeScript)
│   ├── layouts/            # BaseLayout + PageLayout
│   ├── pages/              # All page routes
│   ├── styles/             # Global CSS with Tailwind
│   └── utils/              # Utility functions (imageMap)
├── astro.config.mjs
├── tailwind.config.js
└── tsconfig.json
```

---

## Customization

### Changing Site Info

Edit `src/data/site.ts` to update the site name, description, phone, and URL.

### Changing Colors

Edit `tailwind.config.js` to modify the color palette under the `colors` key. The main brand color is `brand-primary` (`#a9e702`).

### Changing Fonts

1. Replace font files in `public/fonts/`
2. Update `@font-face` declarations in `src/styles/global.css`
3. Update `fontFamily` in `tailwind.config.js`

### Changing Content

All page content is stored in `src/data/` as TypeScript files. Edit these files to update text, images, and links.

### Adding Pages

1. Create a new `.astro` file in `src/pages/`
2. Import `PageLayout` and section components
3. Add content data in `src/data/`

---

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

## License

This project is licensed under the [MIT License](LICENSE).

---

## Author

**Aslam Hasib**

---

Built with [Astro](https://astro.build)
