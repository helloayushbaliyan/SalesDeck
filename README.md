# American Dream — Interactive Sales Deck

> A browser-based, cinematic sales deck for American Dream Mall (East Rutherford, NJ) built with Next.js 16, Tailwind CSS v4, and Framer Motion.

## Tech Stack

| Layer       | Technology                              |
|-------------|----------------------------------------|
| Framework   | Next.js 16 (App Router, JavaScript)     |
| Styling     | Tailwind CSS v4 (CSS-first config)      |
| Animation   | Framer Motion 11                        |
| Icons       | Lucide React                            |
| Fonts       | Google Fonts via `next/font/google`     |
| Deployment  | Vercel                                  |

### Fonts
- **Playfair Display** — headlines (`font-display`)
- **DM Sans** — body copy (`font-body`)
- **Bebas Neue** — stat numbers (`font-stat`)

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Folder Structure

```
app/
  layout.js          # Root layout + font loading + metadata
  page.js            # Main page — renders all sections
  globals.css        # Tailwind v4 @theme config + global styles
components/
  Nav.jsx            # Sticky nav + side dot nav + mobile drawer
  Hero.jsx           # Opening cinematic section
  Property.jsx       # Scale stats + location + SVG map
  Retail.jsx         # Brand grid + leasing paths
  Luxury.jsx         # Luxury wing with gold treatment
  Dining.jsx         # 5 dining category cards
  Attractions.jsx    # Tabbed attractions (dynamic import)
  Events.jsx         # Events platform section
  Venues.jsx         # 3 venue cards with hover effects
  CTA.jsx            # 3-path closing CTA + footer
  Modal.jsx          # Reusable contact modal
  ui/
    StatCounter.jsx  # Animated number counter
    SectionReveal.jsx# Scroll-triggered fade-up wrapper
    ProgressBar.jsx  # Top reading progress bar
```

## Design Decisions

- **Tailwind CSS v4** — This project uses v4's CSS-first configuration (`@theme {}` blocks in `globals.css`) rather than `tailwind.config.js`. Brand colors and custom fonts are registered as CSS custom properties.
- **Dynamic imports** — `Attractions` and `ProgressBar` are dynamically imported with `ssr: false` to reduce initial bundle size and avoid SSR hydration mismatches with Framer Motion.
- **No `tailwind.config.js`** — Not needed for Tailwind v4; all theme extensions live in `globals.css`.
- **CSS variables for fonts** — All three Google Fonts are loaded with `variable` option and applied as CSS custom properties, allowing Tailwind utility classes (`font-display`, `font-body`, `font-stat`) to reference them.

## AI Tools Used

- Antigravity (Google DeepMind) — code generation

## What I'd Improve With More Time

- Real imagery via `next/image` (currently using emoji + CSS gradient placeholders)
- Backend form submission (Resend / SendGrid integration)
- Page transition animations between anchor sections
- Analytics integration (Vercel Analytics / PostHog)
- A/B testing on CTA copy
