# MCOrbit SMP — Official Website

Official Next.js website for **MCOrbit SMP** (`mcorbit.bond`), a community-driven Minecraft multiplayer network featuring Survival, Lifesteal, OneBlock, and Parkour.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack, Cache Components)
- **Language:** TypeScript & React 19
- **Styling:** Tailwind CSS v4 (`@tailwindcss/turbopack`)
- **Typography:** `next/font/google` (`Barlow Condensed`, `Geist`, `Geist Mono`, `Silkscreen`)
- **Motion & Icons:** `motion` (`motion/react`) & `lucide-react`

## Getting Started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint across project source files |

## Configuration & Environment Variables

Server details, game modes, gallery metadata, joining instructions, FAQ entries, and community rules are centralized in [`lib/server-config.ts`](lib/server-config.ts).

Optional environment variables:

| Variable | Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_MC_SERVER_IP` | `mcorbit.play.hosting` | Minecraft Java Edition server address |
| `MC_SERVER_PORT` | `25565` | Server port used by status fallback |
| `NEXT_PUBLIC_SITE_URL` | `https://mcorbit.bond` | Canonical URL for Open Graph, `sitemap.xml`, and `robots.txt` |

## Live Server Status API

[`app/api/server-status/route.ts`](app/api/server-status/route.ts) provides a cached (`45s` TTL) server-side endpoint at `/api/server-status`:

- Queries `api.mcstatus.io/v2/status/java/{host}` with a 5-second timeout.
- Automatically falls back to `api.mcsrvstat.us/3/{host}` on failure.
- Returns live online/offline status, player counts (`online` / `max`), detected version, MOTD, and server icon, or a safe `unavailable` state without fabricated numbers.

## Project Structure

```text
app/
  api/server-status/route.ts   # Cached Minecraft status Route Handler
  rules/page.tsx               # Dedicated server rules page (/rules)
  globals.css                  # Design tokens & reduced-motion rules
  icon.png                     # Official MCOrbit tab icon
  layout.tsx                   # Fonts, metadata, skip link & MotionProvider
  page.tsx                     # Homepage
  robots.ts                    # /robots.txt
  sitemap.ts                   # /sitemap.xml
components/                    # Modular UI sections & interactive widgets
lib/server-config.ts           # Centralized server & content configuration
public/images/                 # Logo and conceptual voxel world renders
DESIGN.md                      # Design system & creative direction
ASSETS.md                      # Visual asset inventory & replacement guide
```

## Design & Assets

- See [`DESIGN.md`](DESIGN.md) for color tokens, typography scale, spacing rules, motion guidelines, and anti-slop criteria.
- See [`ASSETS.md`](ASSETS.md) for the `public/images/` asset inventory and instructions for replacing conceptual renders with live in-game screenshots.

---

*MCOrbit SMP is an independent community server and is not affiliated with, endorsed by, or associated with Mojang Studios or Microsoft.*
