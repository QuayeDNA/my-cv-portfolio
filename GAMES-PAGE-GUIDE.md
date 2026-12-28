# Games page redesign: implementation guide

You are rebuilding the **Games** tab of the portfolio. This document is the design. Follow it, and where it says "ask the owner", stop and ask instead of inventing content.

## 0. Non-negotiables

1. **Tailwind first, custom CSS only where Tailwind genuinely can't do it.** Section 9 lists the only custom CSS allowed. Everything else (layout, spacing, colour, states, responsive, motion-safe variants, container queries, `clip-path` and `mask` through arbitrary properties) is Tailwind classes.
2. **Be honest about what each thing is.** Three games are *in ideation* (design bibles exist, nothing is playable). One item is a hub that gives access to other people's games. One is a UI showcase. Never write copy, badges, buttons or numbers that imply otherwise. No "Play now" on an ideation game. No player counts, downloads, ratings, press quotes or provider logos.
3. **No invented lore.** For Abode and Gold and Iron the only facts available are the title and the existence of a design bible. Use the copy in section 6 and the `TODO(owner)` markers. Do not make up genres, stories or mechanics.
4. **Reuse the site's type and tokens.** Funnel Display (`font-display`) and the hand font (`font-hand`). No new typefaces. Existing theme variables and colours only, plus the few tokens in section 8.
5. **No em dashes, no emoji, no hype words** ("immersive", "revolutionary", "next-level"). Short, plain sentences.
6. **Do not generate real game art.** All artwork is original abstract vector/CSS (section 7). No screenshots or assets from other games.

## 1. The facts (source of truth)

| Item | What it is | Status label | Link |
|---|---|---|---|
| **Irregulars** | A game in ideation. Visual style: 2D vector art in the vein of Hollow Knight and Dead Cells. Story and rules live in its design bible. | In ideation | Its design bible |
| **Abode** | A game in ideation. | In ideation | Its design bible |
| **Gold and Iron** | A game in ideation. | In ideation | Its design bible |
| **Mobile Game Hub** | A separate project. It uses external game providers and gives players free access to their games. It does not make those games. | Project | `TODO(owner)`: hub URL, or none yet |
| **Game UI Showcase** | Game interface components, documented next to the design bibles. | Project | https://dna-playground.vercel.app/games |

The design bible pages live at `https://dna-playground.vercel.app/games`. If each game has its own bible URL, put it in the data file. **If you only have the index URL, use it for all three and ask the owner for the per-game URLs.** Open all external links in a new tab with `rel="noopener noreferrer"` and an accessible label ending in "(opens in a new tab)".

Titles are written exactly: Irregulars, Abode, Gold and Iron, Mobile Game Hub, Game UI Showcase. Ask the owner if the casing or spelling differs.

## 2. Concept: a console shelf

The page is a **game launcher**, like a console home screen: one big selected item in a "stage", and a **shelf** of tiles under it. It is the opposite of a vertical grid of cards.

- Five tiles on the shelf, in this order: Irregulars, Abode, Gold and Iron, Mobile Game Hub, Game UI Showcase.
- **Silhouettes tell the kind of thing it is** (this is the honesty device):
  - the three games = **cartridge** tiles (notched corner), drawn as **blueprints**: dashed outline, faint graph-paper fill, a "design bible" stamp. They look unfinished on purpose.
  - Mobile Game Hub = **rounded app tile** (solid, glossy, finished-looking).
  - Game UI Showcase = **specimen sheet** tile (a small card with 3 UI parts on it).
- Selecting a tile fills the stage (art left or behind, details right) with a short transition. This is the main interaction.
- Below the launcher: two short sections explaining the Hub and the UI Showcase (section 5), then a closing band.

Desktop wireframe:
```
┌──────────────────────────────────────────────────────────────┐
│ IN IDEATION  ·  3 of 5                          (hand note)  │
│ ┌──────────────── stage ──────────────────────────────────┐  │
│ │ [layered art, parallax]      Irregulars                 │  │
│ │                              [In ideation] chip         │  │
│ │                              one-line pitch             │  │
│ │                              3 facts                    │  │
│ │                              [Read the design bible ->] │  │
│ └─────────────────────────────────────────────────────────┘  │
│  ◀  [Irregulars] [Abode] [Gold and Iron] [Hub] [UI kit]  ▶   │
└──────────────────────────────────────────────────────────────┘
```
Mobile: stage on top (art above, details below), shelf becomes a horizontal snap carousel with the next tile peeking.

## 3. Layout (Tailwind)

- Page wrapper: `mx-auto w-full max-w-360 px-5 sm:px-8 lg:px-12`, inside the existing green sheet. Don't set a page background; the sheet colour shows.
- Stage: `grid lg:grid-cols-[1.15fr_0.85fr]`, `min-h-[28rem] lg:min-h-[32rem]`, `rounded-3xl`, `overflow-hidden`, `relative`. Art is an absolutely positioned layer (`absolute inset-0`); details sit above it with `relative z-10`. A gradient scrim under the text keeps contrast: `bg-linear-to-t from-black/60 via-black/20 to-transparent` (or the equivalent in the project's Tailwind version).
- Shelf: `flex gap-3 overflow-x-auto snap-x snap-mandatory pb-4 [scrollbar-width:none]`, tiles `snap-center shrink-0`. On `lg:` it fits without scrolling (`lg:overflow-visible lg:justify-center`).
- Use container queries for the stage content (`@container` on the stage, `@lg:`/`@2xl:` variants) so it adapts to the sheet width, not the viewport.
- Selected tile: `data-[active=true]:scale-110 data-[active=true]:-translate-y-2 data-[active=true]:ring-2 ring-amber-300` plus `transition-transform duration-300`. Non-selected tiles slightly dimmed (`opacity-80 hover:opacity-100`).
- Keep tile sizes in `rem` / `aspect-*` so nothing shifts: cartridge `aspect-[3/4] w-36 sm:w-40`, hub tile `aspect-square w-36`, UI tile `aspect-[4/5] w-36`.

## 4. Behaviour and accessibility

- The shelf is a **tablist**: tiles are `role="tab"` buttons with `aria-selected`, the stage is `role="tabpanel"` with `aria-labelledby`. Roving tabindex. `ArrowLeft/Right` move selection, `Home/End` jump, `Enter` follows nothing (the CTA inside the stage is the only link).
- Pointer: click selects. Drag/swipe the shelf on touch (native scroll with snap). Hover only previews (slight lift), never selects.
- On selection change, move no focus unexpectedly, but announce the change: an `aria-live="polite"` region containing "Irregulars, in ideation".
- Status chips use text, not colour alone. Contrast AA on the scrim.
- `prefers-reduced-motion`: no parallax, no float, instant swaps (use `motion-safe:` for every animation class and `motion-reduce:` fallbacks).
- Deep link: keep the selected item in component state only. Don't add routing.

## 5. Page structure, top to bottom

1. **Intro line** (hand font, small, rotated about -2deg) and a one-sentence heading. See copy in section 6.
2. **Launcher** (shelf + stage).
3. **Mobile Game Hub section.** Heading, 2 sentences, and a small diagram: three abstract "provider" nodes on the left, lines flowing into one hub node, then a phone outline on the right with "free" on it. Built with Tailwind (flex/grid) and an inline SVG for the connector lines (SVG stroke animation is allowed, section 9). Small print under it: "The games belong to their providers. The hub only connects players to them." If the owner supplies a URL, add one outlined button "Open the hub"; otherwise no button.
4. **Game UI Showcase section.** Heading, 2 sentences, and a strip of **4 original UI specimens built in Tailwind** (a segmented health bar, an inventory slot grid of 3x2, a dialogue box with a name tab, a primary/secondary/disabled button trio). They are decorative previews, not the real kit. One button: "See the UI and the design bibles" to the playground URL.
5. **Closing band**: a tilted marquee band (reuse the existing `Marquee` component, `shape="line"`, `angle={-3}`) with "In ideation + Design bibles + Hub + UI". Then one line of text and the bible link again.

Do not add other sections (no timeline, no "stats", no newsletter).

## 6. Copy (use as written; fill the `TODO(owner)` items by asking)

Heading: **Games, and where each one really stands.**
Intro note: *three on paper, one that connects, one for the interface*

Status chips: `In ideation` (amber outline) and `Project` (solid cream).

**Irregulars** (In ideation)
- Pitch: "A 2D game drawn in dark, high-contrast vector art, in the vein of Hollow Knight and Dead Cells."
- Facts: "Status: in ideation" / "Art: 2D vector" / "On paper: story, world and rules in the design bible"
- CTA: "Read the design bible"

**Abode** (In ideation)
- Pitch: `TODO(owner)`: one sentence. Until given, use: "In ideation. Everything about it is written in its design bible."
- Facts: "Status: in ideation" / "On paper: design bible" / `TODO(owner)`: one more true fact, or drop to two facts
- CTA: "Read the design bible"

**Gold and Iron** (In ideation)
- Pitch: `TODO(owner)`, same fallback as Abode.
- Facts and CTA as Abode.

**Mobile Game Hub** (Project)
- Pitch: "A mobile hub that gives players free access to games from external providers."
- Facts: "Games come from external providers" / "Free for players" / "Mobile first"
- CTA: `TODO(owner)` (only if a URL exists)

**Game UI Showcase** (Project)
- Pitch: "Interface components for games, kept next to the design bibles."
- Facts: "Buttons, bars, slots, dialogue" (only list parts that exist, ask the owner) / "Lives with the bibles"
- CTA: "Open the playground"

Hub section copy: "The hub doesn't make these games. It connects players to games from external providers, and it's free for players."
UI section copy: "The interface pieces behind the games, documented in the same place as the design bibles."

## 7. Art direction (original, abstract, no lore)

All art is an `absolute inset-0` layered stack inside the stage: inline SVG and Tailwind gradients, 3 layers at different parallax depths. **Keep each piece of art in its own small component** so it can be replaced when real art exists.

- **Irregulars:** near-black teal-to-ink gradient; a soft light source behind; 2 layers of dark jagged-leaf or fractured-shape silhouettes (original, abstract) in front of fog (a blurred gradient layer using `mask-image`). Accent: a cold cyan glow.
- **Abode:** a neutral blueprint look: graph-paper grid, a large outlined square with a door-like notch, amber accent. No story implied.
- **Gold and Iron:** two flat colour fields, gold and iron grey, meeting along a diagonal seam with a faint texture. Accent: gold.
- **Hub:** soft rounded shapes, 3 small circles feeding one larger circle.
- **UI Showcase:** a specimen sheet: tidy rows of the 4 UI parts at small scale.
Mark Abode and Gold and Iron art as placeholders in code comments (`// placeholder art, replace when art direction exists`).

Palette: use the site's existing colours. The Games tab is dark green, so the sheet is green; ink/cream text; amber `#f2c94c` for status chips and CTAs. Per-item accents above are suggestions that stay inside the stage.

## 8. Motion (GSAP is already in the project; Tailwind for hover/focus states)

| What | How |
|---|---|
| Stage change | Outgoing art layers slide 6% and fade, incoming come from the other side; title lifts through a mask; 0.5s total, `power3.out`. Kill and restart safely on fast switching. |
| Parallax | Pointer move shifts art layers by depth (clamp to a few px). Off for reduced motion and on touch. |
| Tile idle | The selected tile floats 4px (`animate-` keyframe, section 9). |
| Status chip | Text types in (reuse the `Typewriter` or `Decode` component from `components/about/fx.tsx` if present; otherwise skip). |
| Bible CTA | Underline sweep on hover/focus (Tailwind: `bg-linear` + `bg-size` transition). |
| Hub diagram | Lines draw in once when scrolled into view (ScrollTrigger, scroller = the closest `.sheet`). |
| Closing band | Existing `Marquee`, reactive to scroll. |

All motion wrapped in `motion-safe:` or checked via `matchMedia('(prefers-reduced-motion: reduce)')`.

## 9. Custom CSS: the only allowed items

Put these in the existing global stylesheet under a `/* games */` comment, using `@theme` / `@keyframes`:
1. `@keyframes games-float` (4px up/down) exposed as `--animate-games-float`.
2. `@keyframes games-draw` for SVG stroke-dashoffset on the hub lines.
3. One `mask-image` fog gradient if the arbitrary-value form becomes unreadable.
4. A `[data-stamp]::after` "DESIGN BIBLE" rotated stamp on the cartridge tiles, only if it can't be done with an absolutely positioned child.
If you need anything else, ask first. Prefer arbitrary values (`[clip-path:polygon(...)]`, `[mask-image:linear-gradient(...)]`) over new CSS.

## 10. Files

```
src/pages/Games.tsx                    page: sections 1 to 5
src/data/games.ts                      the five items (typed): id, kind, title, status, pitch, facts, href, cta, accent
src/components/games/Launcher.tsx      tablist + stage + keyboard + live region
src/components/games/Tile.tsx          cartridge | app | specimen variants
src/components/games/Stage.tsx         art layer + details + transition
src/components/games/StatusChip.tsx
src/components/games/art/*.tsx         one small component per item (placeholder art)
src/components/games/HubSection.tsx
src/components/games/UiShowcase.tsx
```
`games.ts` is the only place with copy and links, so the owner edits one file.

## 11. Do not build

- Any real artwork, characters, logos or screenshots.
- A playable game or the planned pixel-art street-walk game view (leave the page open for it; do nothing for it now).
- Provider logos, game lists, player counts, ratings, download numbers, testimonials.
- A new router, a CMS, or new dependencies.

## 12. Definition of done

1. `tsc --noEmit` and the production build pass.
2. At 390, 768, 1024 and 1440 px: nothing overflows horizontally, no layout shift when switching items, stage content never overlaps the shelf.
3. Keyboard: Tab reaches the shelf, arrows switch items, the CTA is reachable and shows a focus ring. Screen reader announces the selection.
4. Reduced motion: no parallax, float, draw or marquee movement.
5. **Honesty audit:** every item shows its status chip; the three games have no play/download wording; every external link goes to the intended URL and opens in a new tab; no copy contains invented facts. List any `TODO(owner)` you could not fill.
6. Custom CSS is limited to section 9 (report line counts).
7. Report back: files added, the final copy used for each item, and the questions you still need answered.

## 13. Questions to ask the owner before finishing

1. Per-game design bible URLs (or confirm the index URL is correct for all).
2. One true sentence each for Abode and Gold and Iron.
3. Is the Mobile Game Hub live? URL?
4. Which UI parts does the showcase actually contain?
5. Exact title casing.
