# Australia IPTV (`australia-iptv`)

Light-first streaming website themed on the Australian national flag colours (`#012169` Navy, `#E4002B` Red, `#FFFFFF` White) with a geometric Southern Cross constellation motif and 100% code-built product screens.

## Stack

- **Framework:** Next.js 16 (App Router, Turbopack, Cache Components) + TypeScript
- **Styling:** Tailwind CSS v4 + CSS Design Tokens (`src/styles/tokens.css`)
- **Motion:** GSAP + ScrollTrigger + Lenis smooth scroll + Framer Motion UI states
- **Icons:** `@phosphor-icons/react` (Regular weight)
- **Fonts:** Self-hosted via `next/font/google` (`Bricolage Grotesque`, `Instrument Sans`, `IBM Plex Mono`)

## Local Development & Build

```bash
# Install dependencies
npm install

# Run development server (http://localhost:3000)
npm run dev

# Lint check
npm run lint

# Production build & start
npm run build
npm start
```

## Architecture

- `src/styles/tokens.css` — Colour, typography, 8px spacing, `20px`/`12px` radius, navy-tinted shadow, and motion tokens.
- `src/lib/siteContent.ts` — Verbatim copy from `content.md` (single source of truth).
- `src/components/SouthernCross.tsx` — `<SouthernCross />`, `<CommonwealthStar />`, and `<StarRule />` geometric SVG primitives.
- `src/components/devices/` — Code-built `TvFrame`, `LaptopFrame`, `TabletFrame`, `PhoneFrame`, `DeviceLineup`, `EpgStrip`, `StepIllustrations`, and `ResellerDashboardFrame`.
- `src/sections/` — All 15 story-ordered page sections.

## Environment & Placeholders to Configure

1. **Production URL:** Set `NEXT_PUBLIC_SITE_URL=https://your-domain.com.au` in `.env.local` for canonical URLs, `sitemap.xml`, `robots.txt`, and OpenGraph tags.
2. **Brand Logo:** Replace `src/components/BrandWordmark.tsx` (`data-placeholder="brand-logo"`) and `public/images/og-australia-iptv.svg` when your final SVG/PNG logo is ready.
3. **Checkout, Trial & Support Destinations:** Search for `placeholderAction` and `data-placeholder` across `src/sections/` to wire your live checkout, free-trial request, WhatsApp/chat, support email, and legal policy URLs.
