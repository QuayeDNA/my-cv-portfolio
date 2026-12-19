# Task: build the six scenes for the Graphic design and Software cards

The "What I do" section has three expanding slabs. **Game development is finished** and is your reference implementation: three scenes, a scene player, a signature transition, per-scene doodles. The slab shell and the frames for the other two cards are also done. **Your job is to build the six missing scenes** (3 per card) and each card's signature transition. All content is **invented** (no real client data, names, prices or contact details).

Do only what this document asks. No new dependencies, no new fonts, no images, no changes to the game card.

## 1. What already exists (read these files first)

Everything lives in `src/components/what/`.

| File | What it does |
|---|---|
| `WhatIDo.tsx` | Section shell. Holds slab copy; each slab has `art: (live, scene) => ...`. |
| `Slab.tsx` | One slab. Owns the scene player (`useStage`), opens/closes, staggers text, draws doodles on, pointer parallax. Renders `SceneTabs` (the caption) and the art. |
| `stage/config.ts` | `STAGES`: scene ids, titles, tags and duration (6s) per card. The tabs, icons and title cards all read this. |
| `stage/useStage.ts` | Scene state, autoplay (advance every 6s while open), `goTo(i)` which runs the card's transition. |
| `stage/transitions.ts` | `TRANSITIONS[slabId](root, swap, to)`. Game uses `pixelWipe`. **Design and software currently use a plain `crossfade`: replacing those is part of your task.** |
| `arts/DesignArt.tsx`, `arts/SoftwareArt.tsx` | The frames (pasteboard + artboard; app window + tab strip) with a **placeholder** inside `.wi-view`. You replace the placeholder with real scenes. |
| `arts/game/*` | Reference: `GameScreen.tsx`, `scenes/ShooterScene.tsx`, `platformer/{script,PlatformerView,paint}.ts(x)`, `racer/...`, `SceneDoodles.tsx`. |
| `what.css` | All styles, every class prefixed `wi-`. Design and software frame CSS is in the "design" and "software" blocks. |
| `Doodle.tsx`, `motion.ts` | Doodle primitives; `prefersReduced()`, `useMedia`. |

### The contract
- An art component receives `{ live: boolean, scene: number }`. `live` means the slab is open and revealed: **run loops only then**. `scene` is the index into `STAGES[card].scenes`.
- **All three scenes are mounted at once** (like `GameScreen`); only the current one is visible (`is-on` class). Each scene component takes `{ active: boolean }` where `active = live && scene === myIndex`.
- A scene **must not** own scene state or timers. The Slab does that.

### The pattern every scene follows (copy it from the platformer or racer)
1. `script.ts`: a **pure function of time** `frameAt(t)` for `t` in `[0, DURATION=6)`. Same output for the same `t`. No `Math.random()` (use a seeded generator), no wall-clock time. Also export `POSTER_T` (the best still frame).
2. `XView.tsx`: the static drawing (SVG or DOM) with `data-r="name"` on every element that moves.
3. `paint.ts`: `paint(root, t)` applies `frameAt(t)` to the `data-r` elements (setAttribute / style).
4. `XScene.tsx`: while `active`, add a `gsap.ticker` callback that advances a clock (wrapping at `DURATION`) and calls `paint`. When not active, hold the last frame. With `prefersReduced()`, paint `POSTER_T` once and never animate. Restart the clock at 0 each time the scene becomes active (the Slab's autoplay timer restarts at the same moment).
5. Why: it loops identically, can pause, can be tested frame by frame, and reduced motion gets a good still.

Use SVG for drawn scenes. Use DOM + CSS transforms for UI-like scenes (windows, phone). Either way, the clock and `paint` pattern stays. GSAP is for the ticker and for any one-shot eased tweens; everything per-frame must derive from `t`.

### Units and sizes
- All sizes in `calc(N * var(--u))` where `--u` is `1cqh` on desktop (1% of slab height) and a width-based unit on mobile. Never `px`/`rem`/`vw` for scene geometry.
- **Design board:** `.wi-d-board` is 96u x 55.4u. The artboard placeholder inside is ~66u x 40u (`left 16u, right 14u, top 9u, bottom 6u`).
- **Software window:** `.wi-s-win` is 96u x 55.4u; the tab bar is 6.4u tall; `.wi-view` (the content area) is 96u x ~49u.
- Scenes may use any internal logical canvas (the shooter uses 160x90) and scale to fill their container with CSS.

### Fonts and colours
Reuse the site's: display font via `var(--font-display)` (Funnel Display), hand font via `var(--hand)`. Palette: design = pink slab `#d9958e`, ink `#2a1620`, blue `#2a3ca8`, cream `#fffaf0`, amber `#f2c94c`, green `#1f5d3a`; software = amber slab `#d4a017`, ink `#1d1500`, cream `#f6e7b5`, plus `#2a3ca8`. Don't introduce other typefaces.

## 2. Graphic design card: "an infinite canvas, three artboards"

**Frame:** `DesignArt` shows the pasteboard. Change the single artboard into a **strip of three artboards** side by side inside `.wi-view` (the camera viewport). Each has its own size (below) and its name tag (`.wi-d-aname`). The camera shows one at a time.
**Signature transition: `canvasPan`.** Add it to `stage/transitions.ts` and register it for `design`. It tweens the strip's x (and the artboard handles) to scene `to` over ~0.7s with `power3.inOut`, slightly zooming out in the middle (scale 0.92 then back) and moving a cursor along. Call `swap()` immediately (the pan itself is the transition). Handles and the ruler ticks should appear to move with the camera.
**Cursor:** a small arrow cursor with a name label, moving as part of each scene's beat. Build it once as part of the board (`data-r="cursor"`).

### Scene 1 `identity`: Brand identity (artboard ~56u x 40u)
Use **the real DNA-Studios logo**. The repo already has files `DNA-Studios-BrandMark.svg` and `DNA-Studios-Logo.png`, and a GSAP logo motion system (`LogoReveal`, `LogoLoader`, `AnimatedMark`, `AnimatedWordmark`: a diagonal clip sweep with a blue pen line, then the pen collapses into the blue square). **Reuse `AnimatedMark` / `AnimatedWordmark` (or their primitives); do not redraw the logo from memory or trace the PNG.** Inspect the real SVG first and use its true shapes and colours.

| t (s) | Beat |
|---|---|
| 0.0-1.0 | Construction grid and two guide circles draw in around the mark's footprint (thin ink lines, stroke draw-on). |
| 1.0-2.6 | The mark is drawn by the existing pen/clip sweep; show bezier handles at 2 or 3 anchor points while it draws, then they fade. |
| 2.6-3.6 | Guides and grid fade to 15% opacity. A row of 5 swatches (taken from the logo's colours + 2 neutrals) pops in with stagger. |
| 3.6-5.0 | The wordmark animates in beside or under the mark; a small "clear space" bracket flashes around the lockup. |
| 5.0-6.0 | Hold; the cursor drags the mark ~1u (a tiny nudge) and releases. A "Logo.svg" file tag appears. |

Because the mark has its own GSAP timeline, wrap it so its progress is driven by `t` (e.g. `timeline.progress(p)` from `frameAt`), not left to free-run. Poster frame: after 3.6s.

### Scene 2 `social`: Social (artboard 40u x 40u square, then it duplicates)
| t | Beat |
|---|---|
| 0-0.8 | Empty square artboard; a colour block wipes in. |
| 0.8-2.0 | A cut-out "photo" (an abstract shape or silhouette made of flat shapes, **not** a real person) drops in with a sticker-like tilt; a halftone dot pattern fades behind it. |
| 2.0-3.2 | Headline words slide up through masks, one per line ("Fresh drop." style invented copy). A sticker/badge pops with `back.out`. |
| 3.2-3.8 | Selection handles flash; cursor adds a drop shadow. |
| 3.8-5.4 | The post **duplicates**: two copies peel off and resize to story (tall) and banner (wide) via a "resize" handle drag, the layout re-flowing for each. |
| 5.4-6.0 | All three sit side by side, size labels (1080x1080, 1080x1920, 1500x500) fade in. |

The artboard may reshape (animate its width/height) as part of the beat; that is fine because the camera only needs to frame it.

### Scene 3 `print`: Print & layout (artboard A4 portrait, ~29u x 40u)
| t | Beat |
|---|---|
| 0-0.8 | Blank A4; a 12-column grid and baseline grid fade in (pink/blue hairlines). |
| 0.8-2.4 | Content blocks assemble on the grid with stagger: title (large), subtitle, a 2-column body (grey bars standing for text), a pull-quote, a small table with 3 rows. |
| 2.4-3.6 | Type-scale annotations appear (H1 / H2 / body with pt sizes) with leader lines. |
| 3.6-4.8 | A colour band slides in; a footer line types in; the grid overlay toggles **off** (the page now reads clean). |
| 4.8-6.0 | Crop and bleed marks appear at the corners; cursor taps an "Export PDF" chip that gets a checkmark. |

Poster frame: ~4.6s (clean page with annotations).

## 3. Software card: "an app window, three tabs"

**Frame:** `SoftwareArt` already renders the window with a tab strip that reflects the current scene. **Signature transition: `tabSwitch`.** Add it to `stage/transitions.ts` and register it for `software`: a cursor dot moves to the target tab, the tab presses (scale 0.96, highlight), the content area does a quick **hot-reload flash** (a brief 6% white overlay and a 1px scanline sweep top to bottom) and `swap()` is called at the flash peak. ~0.6s total.

### Scene 1 `web`: Web (split view)
| t | Beat |
|---|---|
| 0-0.6 | Window body splits: code panel (dark) left 45%, page preview (cream) right 55%. |
| 0.6-3.6 | Code **types** line by line (stepped clip-path or per-character reveal derived from `t`): a short GSAP timeline (`gsap.from(".hero", {y:60})` etc.; invented, compilable-looking). When each line completes, a **hot-reload tick** (small green dot blinks) and the corresponding page element animates in on the right (nav, headline mask, three cards staggering up). |
| 3.6-4.8 | Cursor moves over a card; the card lifts and tilts (hover effect) while a code line highlights ("whileHover"). |
| 4.8-6.0 | A scroll: the preview scrolls up ~30% with a parallax layer; code panel shows a final `ship()` line with a caret blink. |

### Scene 2 `mobile`: Mobile (phone in the window body)
A phone frame (~22u x 44u, rounded, notch) centred in the window body, with tiny annotation labels around it ("swipe", "tap") in the hand font.
| t | Beat |
|---|---|
| 0-0.8 | Phone slides up; a stack of 3 cards (invented, abstract content: coloured card with a big word) fans in. |
| 0.8-2.4 | A touch dot presses the top card, drags right along a curve; the card rotates up to 14 degrees; a green "yes" tint grows. |
| 2.4-3.0 | Release past the threshold: the card **flicks** off with velocity and fades; the next card scales up with a spring. |
| 3.0-4.8 | The touch dot repeats on the next card dragging left (red "skip" tint), flick; third card settles. |
| 4.8-6.0 | A bottom sheet slides up with a button; a ripple on tap; a haptic-style small shake of the phone (0.5u). |

### Scene 3 `desktop`: Desktop tool (upload, process, export)
A desktop-app UI inside the window body: sidebar (3 icon dots), main area with a drop zone, a progress bar and an output table. All content invented ("statement.pdf", "ledger.xlsx", rows "Row 01".."Row 06").
| t | Beat |
|---|---|
| 0-0.6 | Empty state: dashed drop zone pulsing. |
| 0.6-2.0 | Two file chips (a PDF-style and a spreadsheet-style icon) fly in along arcs and drop into the zone with a settle bounce; the dashed border turns solid. |
| 2.0-3.8 | A progress bar fills with stepped stages ("Parsing", "Matching", "Checking"); small matched/unmatched counters tick up. |
| 3.8-5.2 | The output table's rows stamp in one by one with a check or flag icon each; a total row sums. |
| 5.2-6.0 | "Export" button depresses; a "Report ready" badge pops; chips for `.xlsx` and `.pdf` appear. |

## 4. Files to create (mirror the game card)
```
arts/design/{identity,social,print}/ script.ts, XView.tsx, paint.ts
arts/design/scenes/{IdentityScene,SocialScene,PrintScene}.tsx
arts/design/DesignStage.tsx         (strip of artboards, cursor, scene visibility)
arts/software/{web,mobile,desktop}/ script.ts, XView.tsx, paint.ts
arts/software/scenes/{WebScene,MobileScene,DesktopScene}.tsx
```
Then update `DesignArt.tsx` / `SoftwareArt.tsx` to render these (remove the placeholders and the `.wi-ph` CSS), add `canvasPan` and `tabSwitch` to `transitions.ts`, and prefix any new CSS `wi-`.

## 5. Constraints
- TypeScript strict passes. No new dependencies, fonts or image files. Invented content only.
- Do not edit `Slab.tsx`, `WhatIDo.tsx`, `stage/useStage.ts`, or anything under `arts/game/`. If you need a contract change, stop and report it.
- Art components are decorative: `aria-hidden="true"` on the board/window (the Slab's scene tabs are the accessible nav). Never put focusable elements inside the art.
- Reduced motion: no animation; show `POSTER_T`.
- Performance: one `gsap.ticker` callback per active scene; remove it when inactive; no layout reads inside `paint`.

## 6. Build and verify, one scene at a time
Work in this order and **ship each step before the next**:
1. `DesignStage` strip + `canvasPan`, with the three placeholders still in place.
2. `identity`, then `social`, then `print`.
3. `tabSwitch` with placeholders, then `web`, `mobile`, `desktop`.

For each scene:
1. `npx tsc --noEmit` passes.
2. For SVG scenes, render frames to check them: SSR the view with `renderToStaticMarkup`, apply `paint` in `jsdom` at several `t`, and rasterise (`cairosvg` or similar); look at 6 to 8 frames (include the poster frame). DOM-based scenes can't be rasterised this way, so unit-check `frameAt` values (positions stay inside the frame, no NaN) and verify visually in the browser.
3. In the browser at 1440, 1024 and 390 px: the scene loops cleanly, doesn't overflow its board/window, the transition into and out of it works from the tabs and from autoplay, and closing the slab pauses it.
4. Reduced motion shows the poster frame.
5. Report: files added, any contract change you needed, and any beat you simplified.

## 7. After all six scenes: doodles
Then follow `DOODLES-design-and-software.md` (marked "apply last"), placing doodles per scene and redrawing them on every scene change, as `arts/game/SceneDoodles.tsx` does.
