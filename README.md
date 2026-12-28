# Sports Merge!

A playful, full-screen cel-shaded Suika/Watermelon-style merge game featuring **11 sports balls with distinct personalities**, **11 illustrated anime + cel-shaded stages** (including a live reactive Bowling Alley LED video wall), **11 playable characters with Hype Meter Active Specials + symmetric Stage Passives**, a **playable Single Player 1v1 CPU Rival campaign**, a **Seeded 25-Ball Tetris/TGM3-Pool spawn economy**, a **fixed-timestep 2D circle physics engine**, and **38 real recorded contextual sports SFX & ambience samples**.

**Play Online:** https://10l-crypto.github.io/sports-merge/ *(edge-to-edge full screen on iPhone, Android, iPad & desktop; on Safari tap Share → Add to Home Screen)*
**Master Design & Dev Reference:** See [`DESIGN_AND_DEV_GUIDE.md`](./DESIGN_AND_DEV_GUIDE.md) for the complete Player Guide, Spawn Economy math, 3-Layer Specials architecture, Cosmetic Catalog, Confirmed vs. Pending Decisions, and App Store Roadmap.

---

## Quick Start (MacBook / Local)

Clone the repository and open it in **Antigravity** (or any editor/browser):

```bash
git clone https://github.com/10l-crypto/sports-merge.git
cd sports-merge
```

- **Instant play**: Double-click `index.html` to open it in Chrome or Safari.
- **Local server** (optional, recommended for dev):
  ```bash
  python3 -m http.server 8000
  # Open http://localhost:8000
  ```

---

## Controls

| Platform | Aim | Drop |
| --- | --- | --- |
| **Desktop (Mouse)** | Move pointer over arena | Click |
| **Desktop (Keyboard)** | `←` / `→` or `A` / `D` | `Space`, `Enter`, or `↓` |
| **iPhone / Touch** | Drag finger across arena | Lift finger to drop |

Press `Esc` (or tap the menu button) to pause.

---

## 11-Tier Ball Squad & Personalities

Each ball is rendered with crisp cel-shaded two-tone art, chunky dark-navy ink outlines, offscreen sprite caching for smooth 60 fps, and its own **personality, resting expression, blinking cadence, and reaction style**:

| # | Ball | Personality | Points | Signature Look / Trait |
| :-: | --- | --- | :-: | --- |
| 1 | **Ping Pong** | Hyper Rookie | 2 | Matte 3-star orange ball, wide eyes, fast blinks, open laugh |
| 2 | **Golf** | Chill Gentleman | 4 | Serene lidded eyes, dainty handlebar mustache, stays calm |
| 3 | **Tennis** | Fierce Ace | 8 | Focused athletic brows, competitive grit-teeth smirk |
| 4 | **Baseball** | Cheeky Slugger | 16 | Playful wink, peeking tongue, `X X` eyes when dizzy |
| 5 | **8-Ball** | Cool Slickster | 32 | Peeks over its "8" badge with cool half-lids & side smirk |
| 6 | **Bowling** | Goofy Heavy | 64 | Asymmetric eyes, buck-tooth grin, cheers during chaos |
| 7 | **Volleyball** | Sunny Optimist | 128 | Always beaming `◡ ◡` happy eyes & extra rosy cheeks |
| 8 | **Soccer** | Fierce Captain | 256 | Sharp competitive brows, grit-teeth anticipation |
| 9 | **Basketball** | Showtime Star | 512 | Swagger wink, raised eyebrow, crooked smirk |
| 10 | **Beach Ball** | Silly Party | 750 | Big open party grin, laughs while falling |
| 11 | **Golden Ball** | Trophy Legend | 1,000 | *Ballon d'Or* laurel sphere, sparkle-star eyes & floating crown |

> Merge two **Golden Balls** together for a **+1,000 × combo** jackpot confetti supernova! Rebalanced radii **`[13, 17, 22, 27, 34, 41, 49, 58, 68, 79, 91]`** match classic *Suika Game* crevice ratios (`6.6%–46.0%` of the `396px` arena width). Alternative ball skins (Variants B & C for every tier) are stored in the renderer ready for future cosmetic unlocks.

### Alive Facial Reactions
- **Gaze tracking**: White sclera + moving pupils look toward incoming fast balls, the hovering ball you're aiming, or recent impacts/merges.
- **Anticipation**: Balls brace when another ball is flying straight at them (or hanging right above on touch drag) with reactive brows and a cartoon sweat drop.
- **Impacts & dizzy bonks**: Medium hits trigger `> <` winces and wavy grimaces; hard hits spin **spiral dizzy eyes** with circling yellow/pink stars overhead while nearby witness balls widen their eyes in **shock**.
- **Merges, danger & idle**: Cheering `^ ^` eyes on nearby merges, startled `O` mouths when falling fast, shaking pupils near the foul line, natural blinking, and subtle breathing squash.

---

## 11 Bespoke Anime + Cel-Shaded 3D-Parallax Stages

Every ball has its own illustrated anime + cel-shaded arena stored in `stages/` (`840×1120`, `~1.48 MB` total), with **live 3D camera parallax, recessed room ambient occlusion, foreground depth motes, grounded ball contact shadows**, and custom neon bumper rails:

| Stage | Sport Theme | Highlights |
| --- | --- | --- |
| 🏓 **Ping Pong Hall** | Ping Pong | Cozy arcade room, Edison bulbs, blue table & warm lamp pulse |
| ⛳ **Golf Green** | Golf | Rolling fairway hills, waving flag, bunker & daylight shimmer |
| 🎾 **Center Court** | Tennis | Grand slam blue court, coral stands, net & floodlight pulse |
| ⚾ **Ballpark Diamond** | Baseball | Twilight stadium light towers, green wall & clay infield |
| 🎱 **Billiard Lounge** | 8-Ball | Shibuya pool hall, brass hanging lamps & emerald felt |
| 🎳 **Bowling Alley** | Bowling | Soaring Tokyo skylight, **live reactive dot-matrix LED video wall**, 3 cyan neon pin bays, lane reflections & looping alley ambience |
| 🏐 **Beach Volley** | Volleyball | Golden sunset clouds, surf sparkles & sand court |
| ⚽ **Soccer Pitch** | Soccer | Sunlit anime stadium, goal net, sweeping sunbeams & green turf |
| 🏀 **Hardwood Court** | Basketball | Arched arena rafters, angled spotlights, hoop & gleaming maple |
| 🏖️ **Summer Boardwalk** | Beach Ball | Tropical pier, bunting flags, umbrella & sparkling cyan lagoon |
| 🏆 **Champion Arena** | Golden Ball | Grand night colosseum, sweeping spotlights & gold confetti motes |

Every stage also features its own **bespoke sport-themed top foul boundary line** (`NET CORD`, `OB ROPE`, `NET TAPE`, `HOME RUN LINE`, `HEAD STRING`, `FOUL LASER`, `NET ANTENNA`, `TOUCHLINE`, `SHOT CLOCK`, `SWIM ROPE`, and `FINISH RIBBON`). Background lighting and sparkles react dynamically to merges and combos; the Bowling Alley LED wall rotates through 4 idle scenes and immediately hijacks the screen for `MERGE!`, `STRIKE!`, `COMBO ×N!`, `NEW BALL!`, `JACKPOT!`, `⚠ FOUL LINE!`, and `GAME OVER`.

---

## Menus, Modes & Settings

Styled in the **Midnight Neon Anime** theme (`#0B0D21` / `#141736` dark card frame, `#00E5FF` cyan borders, `#FF3366` coral offset shadows, `#FFE600` highlights, bold italic `Archivo` + `Spline Sans Mono` score chips):

- **Clean Start Screen**: Single centered game card with animated 3D-swaying backdrop, floating title badge, best score badge (once set), **`Endless Play`** (opens the 11-stage picker to start), **`Story Mode (TBD)`** placeholder, and **`Audio & Settings`**.
- **Compact In-Card HUD** (shown only during active play): Pause/Menu, Score, Best, Next mini-ball, Mute toggle, plus skewed floating corner badges for Physics Mode and active Combo meter.
- **Pause Menu & Game Over**: Resume, Restart (2-tap confirm), Switch Stage, Audio & Settings, Title Screen, and `★ NEW BEST! ★` / `Whistle!` Game Over summary (`Enter`/`Space` quick restart).
- **Settings** (persisted via `localStorage`):
  - **Sport Sound Effects** toggle, accessible volume slider, and `Test` button (previews real bounce + merge recordings for your active sport stage)
  - **Stage Ambience** toggle and volume slider (cozy looping venue audio on Bowling Alley)
  - Live **Real SFX** loading status readout (`37/37`)
  - **Physics Feel**: `Classic`, `Bouncy`, or `Floaty`
  - **Screen Shake** toggle
  - **Drop Line**: `Animated` (laser + gliding chevrons), `Shadow` (subtle contact drop beam), or `Off`
  - **Landing Spot**: `Animated` (rotating 4-arc target reticle), `Shadow` (soft grounded shadow), or `Off`
  - Safe 2-tap **Reset Best** button

---

## Audio Engine (38 Real Recorded Sports & Venue Samples)

Background music is removed in favor of **37 trimmed, normalized contextual SFX samples** (`~167 KB` total) plus **1 seamless looping venue ambience track** (`sfx/amb_bowling.mp3`, `~106 KB`) stored locally in `sfx/`:

- **Every ball has three distinct contextual samples** — **bounce**, **power shot** (dominant hits when `tierDiff >= 2`, hard floor slams), and **merge** — across all 11 sports: Ping Pong, Golf (driver crack / cup drop), Tennis (racket pop / net cord smack / serve grunt + smash), Baseball (glove / bat crack), 8-Ball (clack / break), Bowling (roll / single-pin knock / strike), Volleyball (bump / spike), Soccer (kick / goalpost ring / goal cheer), Basketball (dribble / sneaker squeak + swish), Beach Ball (bop / water splash), and Golden Ball (brass bell / achievement chime), plus **referee whistle**, **crowd cheer**, **clutch-save applause**, and **bowling alley ambience**.
- **Credits / Licenses**:
  - **CC0 (Public Domain)** via Freesound: ping pong (`628637`, `721342`), golf (`593482`, `618282`), tennis (`418547`, `710041`, `412863`, `439340`, `803251`, `788265`), baseball (`816984`, `860786`), billiard clack & break (`539854`, `732672`), bowling (`128969`, `499788`, `766871`, `398078`), volleyball (`497968`, `816991`), soccer (`449870`, `816823`), basketball (`505628`, `518048`, `381410`, `190558`), rubber ball bounce (`423778`), water splashes (`867460`, `398039`), goal cheer (`512261`), applause (`588385`), brass bell (`531031`).
  - **Orange Free Sounds**: crisp tennis ball hit & wooden baseball bat crack.
  - **Mixkit Free SFX License**: golf bounce (`2075`), soccer bounce (`2108`), achievement bell (`600`), referee whistle (`615`), crowd cheer (`459`).
  - **CC BY 4.0** via BudgetPixel AI: volleyball gym floor impact (`517aa69d`) and beach ball bop (`c4c87de3`).

---

## Technical Highlights

- **Physics engine**: Fixed-timestep accumulator (`1/60s`, 6 substeps per step), proper moment of inertia (`I = ½mr²`) for realistic torque and rolling spin, bounds enforced *after* collisions plus a 2-pass pure-position relaxation pass to eliminate stack sinking and jitter, micro-jitter sleep damping, deterministic post-step merging, and damped-spring squash-and-stretch on impacts and merges.
- **Rendering**: DPR-scaled `<canvas>` (`420 × 560` logical playfield), offscreen-cached ball body sprites, upright dynamic face layer, universal `arcTo` rounded-rect helper (`rrPath`, no `ctx.roundRect` dependency for older iOS).
- **Mobile & sandbox safety**: All `localStorage` calls wrapped in `try`/`catch` for opaque-origin WebViews, explicit `aspect-ratio: 420 / 560`, drag-to-aim / lift-to-drop touch handling (with drag-up-to-cancel), `44×44px` mobile touch targets, PWA home-screen meta tags, and zero external CSS or JS dependencies (all styles inlined).

---

## What Was Done (Build History)

1. **Initial Playable Prototype**: Built a standalone Suika-style sports ball merge game with 11 tiers, substep circle physics, aim guide, combo bursts, particle effects, Web Audio SFX, evolution chart, and `localStorage` high score.
2. **iPhone Black-Screen Fix**: Diagnosed and fixed opaque-origin `localStorage` `SecurityError` crashes, added older iOS `matchMedia` fallback, set explicit canvas `aspect-ratio`, and upgraded touch controls to drag-to-aim / lift-to-drop.
3. **Art & Physics Overhaul**: Replaced glossy 2007-style radial gradients with cel-shaded comic-sticker art, thick ink outlines, reactive cartoon faces, squash-and-stretch, confetti bursts, and a rebuilt fixed-timestep physics solver with `I = ½mr²` torque and 2-pass relaxation.
4. **Alive Expressions, Menus, Stages & Settings**: Added gaze tracking, hit anticipation, sweat drops, dizzy spirals/stars, shock reactions, natural blinking, Start Screen, Pause Menu, Settings with accessible volume sliders and physics modes, and 5 initial animated stages with per-stage music.
5. **11 Sport Stages, 11 Ball Personalities & Dual Audio Engine**: Expanded stages from 5 to 11 (one dedicated arena and song for every ball), gave every ball tier its own distinct personality/attitude/features, added a pure-JS PCM-WAV HTML5 `<audio>` fallback alongside compressed Web Audio with live status diagnostics in Settings, and removed `ctx.roundRect` in favor of universal `arcTo`.
6. **GitHub Export**: Organized as a standalone project (`index.html` + this `README.md`) and pushed to [`10l-crypto/sports-merge`](https://github.com/10l-crypto/sports-merge).
7. **Playtest Polish, Zero-Dependency Standalone Build & GitHub Pages**:
   - Fixed demo-ball `bestTier` unlock leak, mid-air aim-guide raycast jump, Settings modal scrolling header, wall-clipping/overlapping score popups, Title Screen stale HUD chrome, and multi-key arrow handling.
   - Added stage-proof double-stroke aim guide, `FOUL LINE` label + filling danger progress meter & countdown, combo decay bar, smooth drop-cooldown preview pop-in, first-time ball discovery banner, gentle early-game spawn ramp, `140ms` drop input buffer, 2-tap `Restart Run` & `Reset Squad` confirms, click-outside modal dismissal, auto-centered stage picker, `Enter`/`Space`/`P`/`M` shortcuts, and touch drag-up-to-cancel.
   - Upgraded mobile (`390×844`) with `44×44px` header buttons and a bottom horizontal `Merge Chain` strip.
   - Inlined all CSS utilities into `index.html` (removing the external Tailwind script), added home-screen meta tags + inline SVG icon, and published on GitHub Pages.
8. **Music Removed & Sport-Specific Foley Overhaul**:
   - Removed background music engine, stage melodies, and Stage Music UI controls.
   - Fixed the substep audio bug (previously skipped 5 of 6 physics substeps) by collecting impacts across all substeps and triggering the loudest distinct floor/wall/ball events with per-tier throttles.
   - Upgraded release, floor/wall bounce, ball-vs-ball collision, merge transformation, and 16 kHz WAV fallback sounds to layered sport-specific foley across all 11 sports.
9. **Streamlined Single-Card UI & 24 Real Sports Audio Samples**:
   - Removed the top header bar, Start Screen stage strip, `Ball Squad` buttons/modal, `Ball Squad & Vibes` sidebar, and mobile `Merge Chain` strip; centered the single game card.
   - Added `Endless Play` (opens the 11-stage picker to start) and `Story Mode (TBD)` placeholder; moved compact play HUD (`Menu`, `Score`, `Best`, `Next`, `Mute`) inside the card during gameplay.
   - Replaced synthesized ball sounds with 24 real trimmed & normalized CC0 / Mixkit / CC BY 4.0 MP3 samples in `sfx/` (~160 KB total) decoded into Web Audio `AudioBuffer`s.
10. **Physics Spin Fix & Upgraded Sport Merge SFX**:
    - Fixed the double sign bug in ball-vs-ball tangential friction (`rvt` had `+` instead of `-` for spin, and `b.angVel` used `+=` instead of `-=`), which injected rotational energy into stacked piles; added `MAX_ANG_VEL` clamp, stronger angular damping, and resting spin sleep so stacked balls settle cleanly.
    - Replaced muffled tennis bounce/merge clips and muddy merge impacts with crisp unmistakable sport recordings (tennis ball pop & racket hit, golf cup drop, wood bat crack, high-passed volleyball spike, soccer kick + goal cheer, beach ball water splash), and removed the extra random hard-bonk sound.
11. **Midnight Neon Anime UI, 11 Cel-Shaded 3D-Parallax Stages, Live Bowling LED Wall & Physics/Art Polish**:
    - Redesigned all 6 screens in **Midnight Neon Anime** (designed in Stitch, inlined with zero Tailwind CDN).
    - Added 11 anime + cel-shaded `840×1120` stage backgrounds in `stages/`, live **3D parallax camera tilt + depth motes + grounded contact shadows**, dynamic reactive overlays on every stage, and a pixel-aligned **Bowling Alley dot-matrix LED video wall** paired with looping CC0 alley ambience (`sfx/amb_bowling.mp3`) and a **Stage Ambience** control in Settings.
    - Code audit & polish fixes: decoupled **upright cel lighting** from rotated sprites, rebuilt **8-Ball** (obsidian gloss + 2.5D rolling vector `"8"`), **Bowling** (ruby marble + 2.5D rolling crown finger holes), **Soccer** (open-center hexagon), **Basketball** (curved globe ribs), **Baseball** (V-chevron stitches), **Golf** (rim dimples), **Beach Ball** (offset cap), and **Gold Cup** (handles + star gem), removed rectangular face stickers on tiers 6–9, flattened mass curve (`r^1.35`) & reduced merge upward kick to tame popcorn launches, deduplicated `touchmove`/`PointerEvent` handlers, added `visibilitychange` auto-pause + `AudioContext` suspend/stop cleanup, active stage auto-scroll, `Enter`/`Space` Game Over restart, and dynamic DPR resize handling.
12. **Contextual 37-SFX System, Animated Guides, Sport Foul Lines, Rebalanced Sizes & Ball Art Refinement**:
    - Replaced `tennis_bounce.mp3` with a real crisp tennis racket hit and added 13 new Freesound CC0 contextual audio samples (`tennis_net`, `applause`, plus `*_power.mp3` for all 11 sports including tennis serve grunt + smash, bowling pin knock, soccer goalpost ring, basketball squeak + swish, driver crack, and water splash), bringing total audio to **37 SFX + 1 ambience (`38` MP3s)**.
    - Added dominant-collision power triggers (`tierDiff >= 2`), tennis wall-net cord hits, clutch-save applause (`>= 1.05s` near foul line), and 3-stage `Test` SFX preview (`bounce` → `power` → `merge`).
    - Upgraded aiming visuals with an **animated laser drop line** (2 gliding chevrons) and rotating **4-arc target reticle**, plus **Drop Line** (`Animated` / `Shadow` / `Off`) and **Landing Spot** (`Animated` / `Shadow` / `Off`) controls in Settings.
    - Replaced the generic red top foul line with **11 bespoke sport-themed boundary lines** (`NET CORD`, `OB ROPE`, `NET TAPE`, `HOME RUN LINE`, `HEAD STRING`, `FOUL LASER`, `NET ANTENNA`, `TOUCHLINE`, `SHOT CLOCK`, `SWIM ROPE`, `FINISH RIBBON`).
    - Rebuilt **Ping Pong** as a **matte celluloid 3-star orange ball**, renamed **Gold Cup → Golden Ball** (*Ballon d'Or* laurel trophy sphere), kept **Variant A** default with **Variants B & C** coded in `drawBallBase()` for future cosmetic skins, and rebalanced radii to **`[13, 17, 22, 27, 34, 41, 49, 58, 68, 79, 91]`**.
13. **Real Three.js WebGL 3D Cel-Shaded Arenas, Full-Screen Mobile UI, Seeded TGM-Pool Economy & Master Guide**:
    - Vendored MIT **Three.js r170** locally (`vendor/three.module.min.js`) and built [`arena3d.js`](./arena3d.js) with 3-band anime toon shading, inverted-hull cel outlines, real perspective cameras, and **11 full-3D sports worlds** (including 10 scattering 3D bowling pins + live 3D LED jumbotron, billowing 3D soccer goal net, swishing 3D basketball hoop, swinging Edison/Tiffany lamps, waving golf flag, undulating hills & animated ocean waves).
    - Replaced boxed desktop-style chrome with a **true edge-to-edge full-screen mobile layout (`100dvw × 100dvh`)**, frameless floating in-world top HUD (circular Pause/Sound, hero Score + crown Best, floating Next bubble), sleek frosted-glass sheets, `3D Camera` (`Dynamic` / `Subtle` / `Locked`) setting, and removed the bottom helper text caption.
    - Upgraded `pickSpawnTier()` to a **Seeded 25-Ball Tetris/TGM3-Pool Generator** (`mulberry32`, `[7,7,5,4,2]`, hard drought caps `[7,7,9,12,20]`, anti-flood history rerolls, drought-weighted pool replenishment, and shared-seed 1v1 Versus determinism).
    - Added [`DESIGN_AND_DEV_GUIDE.md`](./DESIGN_AND_DEV_GUIDE.md) as the canonical Player & Developer Reference Manual.
14. **Restored Illustrated Cel-Shaded Stages + 11 Playable Characters, Hype Meter, 3-Layer Specials & Single Player 1v1 CPU Mode**:
    - Restored all **11 illustrated anime + cel-shaded stages (`stages/*.jpg`)** as the default full-bleed background so stage art matches the cel-shaded balls seamlessly (Three.js prototype remains archived in `arena3d.js`, switched off).
    - Kept pixel-aligned live reactive **Bowling Alley LED video wall** mapped directly to the `cover`-scaled Tokyo skylight jumbotron.
    - Implemented all **11 playable characters** (`Mika`, `Arthur`, `Elena`, `Rico`, `Vince`, `Bruno`, `Sora`, `Leo`, `Dante`, `Kai`, `Aurelia`), each with a **universal Passive**, **100% Hype Meter** (`Shift` / `E` or tap bottom-right Hype button), and **board-wide Active Special** (including `Rally Bounce`, `Chip Wedge`, `Power Serve`, `Home Run Swing`, `Cue Break`, `Strike Plow` ghost bowling ball, `Set & Magnet`, `Cross-Wind`, `Meteor Dunk`, `Tidal Wave`, and `Golden Wildcard`).
    - Added **11 symmetric Stage Passives** toggleable via **`Stage Passives`** in Settings.
    - Built playable **Single Player · 1v1 Campaign** (`90s` timed match vs. scaling CPU rival on each stage sharing the exact same seeded TGM-Pool RNG, with live **VS Rival Bar**, Pressure events on `×3+` combos & Active Specials, Rival specials/nudges, KO/Time victory detection, persistent `storyWins`, and `Next Rival →` progression).

---

## Repository Structure

```text
sports-merge/
├── index.html                  # Full-screen shell, physics, cel balls, TGM-Pool RNG & 38-SFX engine
├── arena3d.js                  # Real Three.js WebGL 3D cel-shaded arena engine (11 arenas + skins)
├── vendor/three.module.min.js  # Locally vendored MIT Three.js r170 (offline safe)
├── sfx/                        # 37 contextual sport SFX + looping bowling alley ambience (~273 KB)
├── stages/                     # Original concept illustrations (reference assets)
├── DESIGN_AND_DEV_GUIDE.md     # Canonical player & developer reference guide
└── README.md                   # Documentation, credits & full build history
```
