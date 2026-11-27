# Abhigna Sharma Akkipeddi — Portfolio

A premium personal portfolio for a data scientist, built with **Next.js (App Router) + TypeScript + Tailwind CSS v4**. Editorial visual direction: paper-and-ink base, heavy Fraunces display type, data set in monospace, one restrained green→blue atmospheric wash.

---

## 1. Tech stack

| Concern | Choice |
|---|---|
| Framework | Next.js 15 (App Router, React 19) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 (CSS-first config in `app/globals.css`) |
| Fonts | `next/font` — Fraunces (display), Inter (text), JetBrains Mono (data) |
| Images | `next/image` (AVIF/WebP, responsive `sizes`) |
| Motion | CSS transitions + a small `IntersectionObserver` reveal, gated by `prefers-reduced-motion` |
| Deploy target | Vercel (any Node host works) |

No runtime UI dependencies beyond React/Next — the icon set and animations are hand-rolled to keep the bundle small (~105 KB first-load JS).

---

## 2. File structure

```
abhigna-portfolio/
├── app/
│   ├── globals.css            # Design tokens + base styles (edit to re-skin)
│   ├── layout.tsx             # Root layout, fonts, global SEO metadata
│   ├── page.tsx               # Home page (composes the section components)
│   ├── not-found.tsx          # Custom 404
│   ├── opengraph-image.tsx    # Dynamic 1200×630 social preview image
│   ├── icon.svg               # Favicon
│   ├── sitemap.ts             # /sitemap.xml
│   ├── robots.ts              # /robots.txt
│   └── work/[slug]/page.tsx   # Case-study template (static per project)
├── components/
│   ├── nav.tsx                # Sticky nav + full-screen mobile menu
│   ├── footer.tsx
│   ├── reveal.tsx             # Scroll-reveal wrapper (reduced-motion safe)
│   ├── section-heading.tsx
│   ├── project-card.tsx
│   ├── metric.tsx
│   ├── copy-email.tsx         # Email + copy-to-clipboard w/ success state
│   ├── icons.tsx
│   └── sections/              # Home-page sections
│       ├── hero.tsx  about.tsx  work.tsx
│       ├── capabilities.tsx  experience.tsx  contact.tsx
├── content/                   # ← ALL editable content lives here
│   ├── profile.ts             # Name, role, hero copy, contact, headline stats
│   ├── projects.ts            # The six case studies
│   └── experience.ts          # Work history, education, capabilities
├── lib/site.ts                # SITE_URL (set to your domain)
├── public/                    # headshot, résumé PDF, project images
└── ...config files
```

---

## 3. Setup

Requires **Node 18.18+** (Node 20+ recommended).

```bash
cd abhigna-portfolio
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build (also type-checks every page)
npm start          # serve the production build
npm run lint       # Next.js lint
```

---

## 4. Deployment

### Vercel (recommended)
1. Push this folder to a Git repo.
2. Import it at [vercel.com/new](https://vercel.com/new). Vercel auto-detects Next.js — no config needed.
3. After the first deploy, set your production domain and update **`lib/site.ts`** (`SITE_URL`) so canonical links, the sitemap, and the social image resolve to the real URL. Redeploy.

### Any Node host
```bash
npm run build && npm start   # serves on $PORT (default 3000)
```
The app is fully static apart from the on-demand OG image, so it also works behind any reverse proxy or as a static export if you remove `next/image` optimization.

---

## 5. Editing content (no component edits needed)

All copy and data are typed and centralized in `content/`:

- **`content/profile.ts`** — your name, role, availability line, hero sentence, About paragraphs, contact details, and the three headline stats.
- **`content/experience.ts`** — `experience` (job history), `education`, and `capabilities`.
- **`content/projects.ts`** — the case studies.

**To add a case study:** copy one object in the `projects` array, give it a unique `slug`, and fill every field. It automatically appears in Selected Work and gets its own `/work/<slug>` page and metadata — no routing to touch. Set `featured: true` to surface it in the 404 shortcuts.

**To swap an image:** drop the file in `public/` (or `public/projects/`) and point the `image.src` / asset path at it. Keep a descriptive `alt`.

**To fill the "What my world looks like" strip:** drop candid photos into `public/world/` and list them in `content/gallery.ts` (see the comments in that file). With fewer than 3 photos the section stays hidden, so it never ships half-finished.

**To replace the résumé:** overwrite `public/Abhigna_Akkipeddi_Resume.pdf` (or change `profile.resumeHref`).

**Integrity rule:** every metric in `projects.ts` and `experience.ts` is sourced from the résumé / project READMEs. The code comments say so — keep it that way; don't add numbers you can't back up.

**To re-skin:** all colors, fonts, and fluid type sizes are CSS variables in the `@theme` block at the top of `app/globals.css`.

---

## 6. Accessibility checklist

- [x] Semantic landmarks: `header`/`nav`, `main`, `footer`, `article`, `section`, ordered/description lists.
- [x] One `h1` per page; headings nest in order.
- [x] Skip-to-content link (visible on focus).
- [x] Visible, on-brand focus ring for all interactive elements (`:focus-visible`).
- [x] Full keyboard operability — nav, mobile menu (with `aria-expanded`/`aria-controls`), all links/buttons.
- [x] Mobile menu locks body scroll and is fully reachable by keyboard.
- [x] `prefers-reduced-motion` respected — reveals and transitions are disabled, content shows immediately.
- [x] Reveal content is **progressive-enhancement safe**: visible without JS, and a failsafe guarantees it never stays hidden.
- [x] All images have descriptive `alt`; decorative gradients are `aria-hidden`.
- [x] Copy-email button uses `aria-live` for its success state.
- [x] Color contrast: ink `#17160f` on paper `#f7f5f0` and paper on night `#100f0a` both exceed WCAG AA for body text.
- [x] `lang="en"` set; text uses relative units and reflows without loss down to 320px.

**Suggested pre-launch pass:** run Lighthouse and axe DevTools, and tab through every page once.

---

## 7. Performance checklist

- [x] ~105 KB shared first-load JS; home route adds ~1 KB. No heavy UI libraries.
- [x] All pages statically prerendered (SSG); case studies via `generateStaticParams`.
- [x] `next/image` with AVIF/WebP and correct `sizes` for the portrait and case-study visuals.
- [x] `next/font` self-hosts fonts with `display: swap` (no layout-shift, no external font request).
- [x] Inline SVG icons — zero icon-font/network cost.
- [x] Animations use only `opacity`/`transform` (compositor-friendly) with `will-change`.
- [x] No client JS on content that doesn't need it — only Nav, Reveal, and CopyEmail are client components.

**Suggested pre-launch pass:** verify Lighthouse Performance ≥ 95 on mobile after deploying to Vercel.

---

## 8. Ideas for version two

1. **MDX case studies** — move long-form narrative to MDX so charts, code, and notebook exports can be embedded inline.
2. **Real project visuals** — add annotated lift/gains curves and model-diagnostic charts (currently only three projects ship an image).
3. **View-transitions** between the work list and case studies for a smoother route change.
4. **Contact form** with a serverless handler (Resend/Formspree) plus spam protection, as an alternative to `mailto:`.
5. **Analytics** (privacy-friendly, e.g. Vercel Analytics/Plausible) to see which case studies recruiters open.
6. **Résumé parity** — a "download résumé" that's generated from the same content source so the site and PDF never drift.
7. **Light/dark toggle** — the token system already supports it; add a persisted theme switch.
8. **i18n scaffolding** if targeting non-US roles.
```
