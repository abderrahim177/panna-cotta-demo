# Panna Cotta — demo site (React)

Demo homepage for **Panna Cotta**, a restaurant in Beni Mellal (Hay Charaf, 3 mars).
Built as a pitch: the colours, the wordmark style and the tagline ("Enjoy the food")
follow the brand's own logo; the content (dishes, hours, phone, address) comes from
their public listing.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # writes the static site into docs/
```

## How it is built

- **React 18 + Vite + Tailwind CSS v4**. No UI kit, no component library.
- **Routes only in `src/App.jsx`** — `<Routes>` with three `<Route>`s and nothing else.
  The router (`HashRouter`), header, footer and phone order bar are mounted in `src/main.jsx`.
  Hash routing is used so the site works on GitHub Pages without a 404 rewrite rule.
- **One component per element**, under `src/components`:
  - `layout/` header, nav, burger button, mobile menu, footer, order bar, scroll reset
  - `sections/` hero, about, info card, menu preview, menu column, dish, features, visit, page head, CTA
  - `ui/` eyebrow, section heading, star rule, info row, feature, button, icons
- **Backdrop**: `components/background/` holds the ambient layer — `SiteBackdrop` (fixed, mounted
  once in `main.jsx`, so it is the same light on every route and never restarts on navigation),
  `BackgroundField`, `AuroraGlow`, `BlobCluster`, `WaveBands`. CSS keyframes only, paused while
  offscreen, still under `prefers-reduced-motion`. Sections that used to paint over it with an
  opaque fill now use a translucent one.
- **Scroll reveal**: `hooks/useReveal.js` + `ui/Reveal.jsx`. The safe default is visible: a block is
  hidden only after the hook has measured it below the fold, with one shared IntersectionObserver
  that unobserves each block as it reveals. No scroll listeners, transform and opacity only, and
  nothing at all when JS, the observer or motion is unavailable.
- **Content in data files**: `src/data/business.js` (name, address, phone, hours, WhatsApp link)
  and `src/data/menu.js`. Change the business in one place.
- **Styles: Tailwind CSS v4, CSS-first.** `@tailwindcss/vite` is in `vite.config.js`, and
  `src/index.css` is the only stylesheet:
  - `@import "tailwindcss";` — no `tailwind.config.js`, no `@tailwind base/components/utilities`.
  - `@theme { … }` holds the design system as tokens: the palette (`--color-ink`, `--color-gold`,
    `--color-cream` …), the two type families (`--font-display` Amiri, `--font-body` IBM Plex Sans
    Arabic), the type scale (`--text-h1` … `--text-mark`), the spacing rhythm (`--spacing-section`,
    `--spacing-gutter`), the widths (`--container-wrap`, `--container-measure`) and the five
    breakpoints the layout uses (`nav`, `hero`, `feat`, `menu`, `phone`).
  - `@layer base` sets only page-level defaults: body colours and type, heading family,
    focus ring, selection, and the phone padding that keeps the order bar off the footer.
  - Three `@utility` helpers exist because they are gradient recipes, not layout:
    `bg-hero-glow`, `bg-page-glow`, `bg-visit-glow`. `ltr` isolates latin/numeric runs in RTL text.
  - Everything else is Tailwind utilities written in the JSX, so the markup is the stylesheet.
  - Tailwind v4 needs no PostCSS config and no autoprefixer; the Vite plugin does it.

## Dish detail modal

On the menu (and the menu preview on the home page) every dish row is a button that opens
`src/components/menu/DishModal.jsx`: a blurred backdrop plus a card with the dish name,
category, description, the price line ("اسأل عن الثمن") and a WhatsApp order button that
carries the dish name in the message.

- One component per element: `DishModal` (behaviour: portal, scroll lock, Escape, focus
  trap, enter/exit transition), `DishBackdrop`, `DishCard`, `DishCloseButton`,
  `DishDetailRow`, `DishOrderAction`.
- The open dish is held by `src/hooks/useDishDetail.js`, used by `pages/MenuPage.jsx` and
  `sections/MenuPreview.jsx`. `App.jsx` stays routes-only.
- Dialog semantics: `role="dialog"`, `aria-modal`, labelled by the dish name and described
  by its description; focus moves into the card on open and back to the dish row on close.
  Escape, the X button and a backdrop click all close; clicks inside the card do not.
- No animation library: the transition is Tailwind utilities on opacity/transform.

## Deploy

The built site lives in `docs/`, so GitHub Pages can serve it from the `main` branch,
folder `/docs`. `vite.config.js` uses `base: './'` so it works from a project subpath.

## Content notes

- No prices anywhere: every dish says "اسأل عن الثمن" (ask the price).
- Hours and phone come from the restaurant's public listing and should be confirmed with the owner.
- The footer marks the page as a demo.
