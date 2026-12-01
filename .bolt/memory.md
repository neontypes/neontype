# Project memory

## Product intent & audience

- Browser-based futuristic typing arcade game: falling words, automatic target selection, spaceship shooter typing mechanic, level progression, performance analytics.
- Game modes: Falling Words Game Mode, Simple Typing Mode.
- Audience: players wanting a premium, gaming-inspired typing practice experience (speed/accuracy/skills).
- Formerly branded TYPEVERSE; now officially **NEONTYPE** (TYPEVERSE retired).

## Brand personality & voice

- Futuristic, modern, premium, technological, minimalistic, gaming-inspired, fast and responsive.
- Feels like a premium futuristic typing platform, not an ordinary typing test site.

## Visual design & UX direction

- Foundation: existing purple futuristic theme.
- Logo: wordmark "NEONTYPE" with "NEON" in cyan and "TYPE" in purple, preserving prior layout; subtle neon glow/lighting effects; desktop + mobile friendly; no external image dependencies.
- Favicon: new neon "N" icon.
- UI must preserve existing responsive design, scrolling behavior, animations/transitions, and sound effects.
- Logo glow and favicon rendering not yet visually verified in-browser.

## Decisions, constraints & rationale

- Stack: vite-react; JSX + Tailwind classes + React hooks + Lucide React icons; `@/` path alias maps to `src/`. No extra UI/icon/theme packages.
- Rebrand is text/identity/metadata only — not a rebuild. Do not modify game logic, mechanics, or calculations.
- Updated: main menu logo, HTML title, meta description, Open Graph/social sharing tags, favicon.
- Browser title: "NEONTYPE – Futuristic Online Typing Game".
- Meta description: "NEONTYPE is a futuristic online typing game designed to improve your typing speed, accuracy, and skills through immersive typing challenges and interactive gameplay."
- Intentionally did NOT rename internal storage keys / variables / functions / routes so existing players keep saved records and settings; no backend or database introduced.
- Do not break imports/dependencies, delete components, overwrite working code, or add packages.
- Build passes; no remaining TYPEVERSE user-facing text found in app.

## Open questions & assumptions

- Assumption: leaving storage keys with old name keeps user data compatible (no migration needed).
- Visual verification of logo glow and favicon display still pending.
- Any non-user-facing TYPEVERSE references in comments/config assumed acceptable; confirm if strict total removal is required later.