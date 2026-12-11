# MCOrbit SMP — Design System & Creative Direction (`DESIGN.md`)

## 1. Creative Direction

**Concept:** *MCOrbit — A World Beyond Ordinary.*

MCOrbit is positioned as a deliberate, crafted multiplayer world rather than a loud, pay-to-win server hub. Instead of generic neon server banners, floating glow cards, or default SaaS gradients, the interface behaves like a modern game launch portal anchored in deep pine-obsidian surfaces, architectural hairlines, crisp editorial display typography, and atmospheric voxel world renders.

### Reference Synthesis & Decision Ledger

| Reference | Observed Strength | What MCOrbit Adapts | What MCOrbit Rejects |
| :--- | :--- | :--- | :--- |
| **Wynncraft** | Dark cinematic world-building, moody forest/obsidian depth, clear Play CTA | Full-bleed twilight voxel key art, adventure-driven storytelling | Heavy RPG scroll textures and dense forum clutter |
| **Origin Realms** | Crisp modern polish, bright lime/emerald clarity against clean containers | Vibrant emerald-lime (`#8BE04E`) reserved for primary CTAs and live signals | Oversaturated pastel backgrounds and playful rounded cards everywhere |
| **Valorant / LoL** | Asymmetric editorial grids, bold condensed display headlines, disciplined red/accent usage | Architectural hairline dividers, tight uppercase condensed display headers, full-bleed mode art | Aggressive esports flashiness and heavy full-screen video blockers |
| **Minecraft.net** | Iconic block geometry, unmistakable voxel world warmth, restrained pixel nostalgia | Subtle stepped voxel corner geometry and sparing pixel label accents | Multi-brand franchise sprawl and heavy promo carousels |
| **Linear / Raycast** | Near-black depth (`#0B0F0D`), 1px structural borders, crisp tabular mono metadata, instant micro-interactions | Precision server connection widget, tabular-nums server ledger, fast deterministic transitions | SaaS dashboard chrome and generic mock UI windows |
| **Apple / Resend** | Vertical pacing, generous breathing room, calm copy sitting on uncluttered sky/negative space | Directional dark vignette behind hero headline, one focused idea per section | Pure monochrome minimalism devoid of world atmosphere |

---

## 2. Color Tokens

All UI surfaces derive from a unified pine-obsidian neutral ramp tinted subtly toward deep forest green, paired with a disciplined lime-emerald accent reserved strictly for primary actions, active states, and live server indicators.

```css
:root {
  /* Backgrounds & Surfaces */
  --bg-canvas: #0B0F0D;         /* Primary page ground */
  --bg-surface: #121914;        /* Secondary band & structural containers */
  --bg-elevated: #18221B;       /* Interactive hover / popover / drawer surface */
  --bg-overlay: rgba(11, 15, 13, 0.88);

  /* Brand Accents (Strategic Use Only) */
  --accent-primary: #8BE04E;    /* Primary CTA, live online dot, active selection */
  --accent-primary-hover: #9EE867;
  --accent-secondary: #D6F5A3;  /* Subtle highlight text on dark, active indicator */
  --accent-ink: #0B0F0D;        /* Dark text placed on #8BE04E (11.8:1 contrast) */

  /* Typography Ramp */
  --text-primary: #F3F5EF;      /* Bone white — headlines & primary body (17.2:1 on canvas) */
  --text-secondary: #929D94;    /* Sage slate — descriptions & lead copy (6.8:1 on canvas, 5.9:1 on surface) */
  --text-muted: #7F8C81;        /* Metadata & captions (4.7:1 on surface — WCAG AA compliant) */

  /* Borders & Hairlines */
  --border-subtle: #263329;     /* Architectural 1px dividers and container frames */
  --border-strong: #354739;     /* Interactive hover & focus frame */

  /* Semantic Status */
  --status-online: #8BE04E;
  --status-offline: #E05A4E;
  --status-checking: #C7A652;
}
```

### Strict Color Rules
- **60 / 30 / 10 Discipline:** ~80% deep obsidian-forest neutrals (`#0B0F0D`, `#121914`), ~15% text hierarchy (`#F3F5EF`, `#929D94`), ~5% strategic lime-emerald (`#8BE04E`).
- **No Violet / Purple Gradients:** Zero indigo/violet hues anywhere in UI chrome.
- **No Neon Glows:** Focus and hover states use crisp border/surface steps, never fuzzy `box-shadow` halos.
- **Accessible Contrast:** All readable body and metadata text meets or exceeds `4.5:1` contrast against its surface. `#0B0F0D` ink on `#8BE04E` buttons delivers `>11:1` contrast.

---

## 3. Typography System

Selected pairing balances gaming authority with editorial precision:

- **Display Font (`--font-display`):** `Barlow Condensed` (weights `600`, `700`) via `next/font/google`
  - Used for hero `h1`, section `h2` titles, game mode titles, and architectural step numbers.
  - Tracking: `-0.02em` on `h1` and `-0.015em` on `h2`. Tight line-height (`0.96`–`1.05`).
- **Body & UI Font (`--font-sans`):** `Geist` (weights `400`, `500`, `600`) via `next/font/google`
  - Base `16px`, line-height `1.6` for prose, `60–72ch` max measure.
  - Never use light (`300`) weights or negative tracking on small text.
- **Monospace / Telemetry (`--font-mono`):** `Geist Mono` via `next/font/google`
  - Reserved strictly for server IP (`mcorbit.play.hosting`), tabular player counts (`2 / 10`), port numbers (`25565`), and version strings (`Paper 1.21.11`). Always uses `font-variant-numeric: tabular-nums`.
- **Decorative Pixel Accent (`--font-pixel`):** `Silkscreen` (weight `400`) via `next/font/google`
  - Used **sparingly** only for small voxel coordinate / tag micro-markers (never for section headings, paragraphs, or primary navigation).

### Type Scale
| Role | Font | Size | Weight | Line Height | Tracking |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Hero Display (`h1`) | Barlow Condensed | `clamp(3.25rem, 6.4vw, 5.75rem)` | 700 | `0.95` | `-0.02em` |
| Section Display (`h2`) | Barlow Condensed | `clamp(2.25rem, 4.2vw, 3.5rem)` | 700 | `1.0` | `-0.015em` |
| Mode / Feature Title (`h3`) | Barlow Condensed | `clamp(1.5rem, 2.4vw, 2rem)` | 600 | `1.1` | `-0.01em` |
| Lead Paragraph | Geist | `1.125rem` (`18px`) | 400 | `1.6` | `0` |
| Body Copy | Geist | `1rem` (`16px`) | 400 | `1.6` | `0` |
| UI Control / Nav | Geist | `0.875rem` (`14px`) | 500 | `1.2` | `0` |
| Telemetry / IP | Geist Mono | `0.875rem` (`14px`) | 500 | `1.2` | `0.02em` |

---

## 4. Spacing & Grid System

- **Base Unit:** `4px` (`0.25rem`). All spacing uses multiples of `4px` (`4, 8, 12, 16, 20, 24, 32, 48, 64, 96, 128`).
- **Max Container Width:** `1280px` (`max-w-7xl`) with horizontal gutters of `20px` (mobile), `32px` (tablet), `48px` (desktop).
- **Section Rhythm:** `80px`–`120px` vertical padding between major sections, alternating between `#0B0F0D` canvas, `#121914` surface bands, and full-bleed imagery so sections never blur together.
- **Heading Clearance:** Always more space above a section heading (`>= 48px`) than below it (`16px–24px`) so headings anchor cleanly to their content.

---

## 5. Component Styling Rules

- **Geometry & Radii:** Restrained architectural corners (`2px` / `4px` for inputs, image frames, and structural panels; `4px` for primary rectangular gaming buttons; `9999px` only for tiny status indicators). No `rounded-3xl` bubble cards.
- **Elevation:** Flat surface stepping (`#0B0F0D` → `#121914` → `#18221B`) with `1px solid #263329` hairlines. Never stack a 1px border under a large drop shadow, and never nest cards inside cards.
- **Buttons:**
  - Primary (`Play MCOrbit`, `Play Now`): `#8BE04E` background, `#0B0F0D` bold label, `4px` radius, `44px+` height, crisp darken/brighten hover (`120ms`), `scale(0.98)` press feedback (`90ms`).
  - Secondary (`Join Discord`): `#121914` / transparent surface, `1px solid #263329` (hover `#354739`), `#F3F5EF` text.
- **Icons:** `lucide-react` exclusively, consistent `1.75` stroke width, sized `16px`–`20px`. Zero emoji UI icons.

---

## 6. Motion Guidelines

Grounded in Emil Kowalski's design engineering craft:

- **Purpose:** Every animation conveys **feedback** (Copy IP check, button press), **continuity** (mobile menu drawer, FAQ accordion, lightbox), or **hierarchy** (staggered hero entrance).
- **Timing Tokens:**
  - Micro-interactions (hover, press, copy confirmation): `120ms`–`150ms` `cubic-bezier(0.22, 1, 0.36, 1)`
  - State transitions (tabs, FAQ expand, navbar solid/transparent): `200ms`–`260ms` `cubic-bezier(0.22, 1, 0.36, 1)`
  - Modal / Lightbox / Drawer reveal: `240ms`–`320ms`
- **Performance:** Animate only `transform` and `opacity` (plus explicit `background-color` / `border-color`). Never use `transition: all` or animate layout dimensions (`width`/`height`) arbitrarily.
- **Hero Parallax:** Restrained scroll-linked `transform: translateY()` on the hero backdrop image only (`0` to `48px` travel), disabled completely under `prefers-reduced-motion`.
- **Reduced Motion:** Wrap animated flows in `<MotionConfig reducedMotion="user">` and provide `@media (prefers-reduced-motion: reduce)` CSS overrides so all content stays visible and static when requested.

---

## 7. Responsive Design Principles

- **Breakpoints Checked:** `1440px` (desktop), `1024px` (laptop), `768px` (tablet), `390px` (mobile), plus `320px` overflow safety.
- **Touch Targets:** Every interactive link, button, accordion trigger, and lightbox control meets `>= 44px` height/hit-area on touch devices.
- **Layout Adaptation:** Multi-column editorial splits stack cleanly in reading order (copy before media where helpful, except gallery visuals where ordered intentionally), with zero horizontal overflow (`overflow-x: clip`).

---

## 8. Anti-Slop Checklist

- [x] No purple/blue gradients, glowing borders, or glassmorphic floating blobs.
- [x] No generic 4-card identical bento grids or cards nested inside cards.
- [x] No emojis used as UI icons.
- [x] No fabricated player counts, fake uptime percentages, or invented testimonials.
- [x] Every Game Mode has a distinct editorial layout and art-directed visual.
- [x] Real server status fetched from server-side `/api/server-status` with caching, timeout, and honest offline/unavailable fallbacks.
- [x] All non-MCOrbit server screenshots clearly labeled as conceptual world artwork in `ASSETS.md` and the Gallery header until real server captures are supplied.
