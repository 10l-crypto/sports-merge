# Sports Merge!

A playful, cartoon, cel-shaded Suika/Watermelon-style merge game featuring **11 sports balls with distinct personalities**, **11 sport-themed animated stages**, a **fixed-timestep 2D circle physics engine**, and a **sport-specific dual Web Audio + HTML5 PCM-WAV foley SFX engine**—all in a single zero-build, zero-dependency `index.html`.

**Play Online:** https://10l-crypto.github.io/sports-merge/ *(works on iPhone, Android, iPad & desktop; on Safari tap Share → Add to Home Screen)*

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
| 1 | **Ping Pong** | Hyper Rookie | 2 | Wide eyes, fast breathing & quick blinks, open laugh |
| 2 | **Golf** | Chill Gentleman | 4 | Serene lidded eyes, dainty handlebar mustache, stays calm |
| 3 | **Tennis** | Fierce Ace | 8 | Focused athletic brows, competitive grit-teeth smirk |
| 4 | **Baseball** | Cheeky Slugger | 16 | Playful wink, peeking tongue, `X X` eyes when dizzy |
| 5 | **8-Ball** | Cool Slickster | 32 | Peeks over its "8" badge with cool half-lids & side smirk |
| 6 | **Bowling** | Goofy Heavy | 64 | Asymmetric eyes, buck-tooth grin, cheers during chaos |
| 7 | **Volleyball** | Sunny Optimist | 128 | Always beaming `◡ ◡` happy eyes & extra rosy cheeks |
| 8 | **Soccer** | Fierce Captain | 256 | Sharp competitive brows, grit-teeth anticipation |
| 9 | **Basketball** | Showtime Star | 512 | Swagger wink, raised eyebrow, crooked smirk |
| 10 | **Beach Ball** | Silly Party | 750 | Big open party grin, laughs while falling |
| 11 | **Gold Cup** | Royal Legend | 1,000 | Sparkle-star eyes & floating golden mini-crown |

> Merge two **Gold Cups** together for a **+1,000 × combo** jackpot confetti supernova!

### Alive Facial Reactions
- **Gaze tracking**: White sclera + moving pupils look toward incoming fast balls, the hovering ball you're aiming, or recent impacts/merges.
- **Anticipation**: Balls brace when another ball is flying straight at them (or hanging right above on touch drag) with reactive brows and a cartoon sweat drop.
- **Impacts & dizzy bonks**: Medium hits trigger `> <` winces and wavy grimaces; hard hits spin **spiral dizzy eyes** with circling yellow/pink stars overhead while nearby witness balls widen their eyes in **shock**.
- **Merges, danger & idle**: Cheering `^ ^` eyes on nearby merges, startled `O` mouths when falling fast, shaking pupils near the foul line, natural blinking, and subtle breathing squash.

---

## 11 Bespoke Sport Stages

Every ball has its own illustrated, animated arena, custom bumper rails, and ambient page palette:

| Stage | Sport Theme | Highlights |
| --- | --- | --- |
| 🏓 **Ping Pong Hall** | Ping Pong | Warm rec-room lamps, crossed paddles, blue table & mesh net |
| ⛳ **Golf Green** | Golf | Rolling hills, sand bunker, striped green & waving `18` flag |
| 🎾 **Center Court** | Tennis | Crowd stands, clay apron, royal blue court & net |
| ⚾ **Ballpark Diamond** | Baseball | Outfield fence, `PLAY BALL!` scoreboard, bases & foul lines |
| 🎱 **Billiard Lounge** | 8-Ball | Brass overhead lamps, emerald baize & corner pockets |
| 🎳 **Bowling Alley** | Bowling | Neon `STRIKE!` sign, hopping pins, pink gutters & maple lane |
| 🏐 **Beach Volley** | Volleyball | Ocean waves, golden sand & yellow-taped volley net |
| ⚽ **Soccer Pitch** | Soccer | Goal net, cheering bouncing fans & striped emerald turf |
| 🏀 **Hardwood Court** | Basketball | Spotlights, polished maple floor, painted key & orange hoop |
| 🏖️ **Summer Boardwalk** | Beach Ball | Lagoon, bunting flags, umbrella & pink/cyan starfish |
| 🏆 **Champion Arena** | Gold Cup | Sweeping spotlights, marble pillars, red carpet & gold sparkles |

Background elements react dynamically to merges and combos (fans jump higher, waves crest, lights brighten, pins bounce).

---

## Menus, Modes & Settings

- **Clean Start Screen**: Single centered game card with animated hopping mascot balls, floating title badge, best score badge (once set), **`Endless Play`** (opens the 11-stage picker to start), **`Story Mode (TBD)`** placeholder, and **`Audio & Settings`**.
- **Compact In-Card HUD** (shown only during active play): Pause/Menu, Score, Best, Next mini-ball, Mute toggle, plus floating corner badges for Physics Mode and active Combo meter.
- **Pause Menu & Game Over**: Resume, Restart (2-tap confirm), Switch Stage, Audio & Settings, Title Screen, and `★ NEW BEST! ★` / `Whistle!` Game Over summary.
- **Settings** (persisted via `localStorage`):
  - **Sport Sound Effects** toggle, accessible volume slider, and `Test` button (previews real bounce + merge recordings for your active sport stage)
  - Live **Real SFX** loading status readout (`24/24`)
  - **Physics Feel**: `Classic`, `Bouncy`, or `Floaty`
  - **Screen Shake** and **Aim Guide Line** toggles
  - Safe 2-tap **Reset Best** button

---

## Audio Engine (24 Real Recorded Sports Samples)

Background music is removed in favor of **24 trimmed, normalized real audio samples** stored locally in `sfx/` (~160 KB total, loaded into Web Audio `AudioBuffer`s for zero-latency pitch-shifted playback with HTML5 `<audio>` fallback):

- **Every ball has its own bounce AND merge sample**: Ping Pong, Golf, Tennis, Baseball (glove catch / bat crack), 8-Ball (billiard clack / break shot), Bowling (roll / strike pins), Volleyball, Soccer, Basketball (dribble / net swish), Beach Ball, and Gold Cup (brass bell / achievement chime), plus real **referee whistle** and **crowd cheer**.
- **Credits / Licenses**:
  - **CC0 (Public Domain)** via Freesound: ping pong (`628637`), golf cup drop (`593482`), tennis racket hit (`418547`), baseball glove (`816984`), billiard clack & break (`539854`, `732672`), bowling roll & strike (`128969`, `766871`), volleyball outdoor hit (`497968`), basketball bounce & swish (`505628`, `518048`), rubber ball bounce (`423778`), water splash (`867460`), goal cheer (`512261`), brass bell (`531031`).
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

---

## Repository Structure

```text
sports-merge/
├── index.html   # Complete self-contained Sports Merge! game
├── sfx/         # 24 trimmed real recorded sports MP3 samples (~160 KB)
└── README.md    # Documentation, credits & full build history
```
