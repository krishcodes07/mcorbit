# MCOrbit Visual Assets & Replacement Guide (`ASSETS.md`)

All current visual imagery in `public/images/` consists of **original conceptual Minecraft-inspired voxel renders** generated specifically for the MCOrbit SMP palette and aspect ratios. They are clearly labeled in the Gallery section as conceptual world renders until live in-game MCOrbit server screenshots are supplied.

## Asset Inventory (`public/images/`)

| File | Usage | Aspect Ratio | Status / Replacement Guidance |
| :--- | :--- | :--- | :--- |
| `public/images/hero-world.jpg` | Hero background key art & Open Graph share image | 16:9 | Conceptual twilight citadel render. Replace with an atmospheric wide-angle screenshot of MCOrbit's actual spawn/world with dark left-side sky framing. |
| `public/images/mode-survival.jpg` | Survival mode editorial showcase + Gallery | 3:2 | Conceptual survival valley render. Replace with an actual Survival player town or landscape screenshot from MCOrbit. |
| `public/images/mode-lifesteal.jpg` | Lifesteal mode showcase + Gallery | 4:3 | Conceptual basalt PvP fortress render. Replace with an actual Lifesteal arena or combat zone capture from MCOrbit. |
| `public/images/mode-oneblock.jpg` | OneBlock mode showcase | 4:3 | Conceptual floating starter island render. Replace with a live screenshot of an active MCOrbit OneBlock island. |
| `public/images/mode-parkour.jpg` | Parkour mode panoramic showcase + Gallery | 16:9 | Conceptual sky-course render. Replace with an actual MCOrbit Parkour course screenshot. |
| `public/images/gallery-lobby.jpg` | Gallery — Server Lobby | 16:9 | Conceptual spawn plaza render. Replace with an actual MCOrbit Lobby screenshot. |
| `public/images/gallery-builds.jpg` | Gallery — Player Builds | 3:4 | Conceptual alpine player observatory render. Replace with a real community build screenshot from MCOrbit. |
| `public/images/gallery-community.jpg` | Gallery — Community Moments | 16:9 | Conceptual campfire & gathering render. Replace with a real community event screenshot from MCOrbit. |

## Brand Logo & Favicon

- `public/images/mcorbit-logo.png` — Official MCOrbit SMP crest logo (converted cleanly to transparent RGBA PNG from the supplied official logo).
- `app/icon.png` — Official MCOrbit SMP browser tab icon derived from the same logo.
- The live server status widget also automatically displays the server's real 64×64 PNG icon returned by `/api/server-status` whenever `mcorbit.play.hosting` is online.
