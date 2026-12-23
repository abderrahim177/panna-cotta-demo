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

- **React 18 + Vite**, no UI kit, no CSS framework.
- **Routes only in `src/App.jsx`** — `<Routes>` with three `<Route>`s and nothing else.
  The router (`HashRouter`), header, footer and phone order bar are mounted in `src/main.jsx`.
  Hash routing is used so the site works on GitHub Pages without a 404 rewrite rule.
- **One component per element**, under `src/components`:
  - `layout/` header, nav, burger button, mobile menu, footer, order bar, scroll reset
  - `sections/` hero, about, info card, menu preview, menu column, dish, features, visit, page head, CTA
  - `ui/` eyebrow, section heading, star rule, info row, feature, icons
- **Content in data files**: `src/data/business.js` (name, address, phone, hours, WhatsApp link)
  and `src/data/menu.js`. Change the business in one place.
- **Styles**: `src/styles/tokens.css` holds the whole design system (colour, two type families,
  type scale, 4 px spacing scale). `base.css` resets and base type. `components.css` styles the
  components, mobile first.

## Deploy

The built site lives in `docs/`, so GitHub Pages can serve it from the `main` branch,
folder `/docs`. `vite.config.js` uses `base: './'` so it works from a project subpath.

## Content notes

- No prices anywhere: every dish says "اسأل عن الثمن" (ask the price).
- Hours and phone come from the restaurant's public listing and should be confirmed with the owner.
- The footer marks the page as a demo.
