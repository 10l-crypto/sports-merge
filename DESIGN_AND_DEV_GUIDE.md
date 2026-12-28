# Sports Merge! — Complete Player & Developer Reference Guide

> **Canonical Reference Manual** covering gameplay, controls, **11 illustrated anime + cel-shaded stages**, **11 playable characters & Hype Meter specials**, **Single Player 1v1 CPU Rival mode**, the **Seeded 25-Ball Tetris/TGM3 Spawn Economy**, **Free-to-Play Cosmetic Monetization**, **Confirmed vs. Pending Design Decisions**, and the **App Store Technical Roadmap**.

**Live Build:** https://10l-crypto.github.io/sports-merge/
**Repository:** https://github.com/10l-crypto/sports-merge

---

## Part 1 — Player Guide

### Core Loop
Drop sports balls into the arena so two identical balls collide and **merge** into the next tier up — all the way from **Ping Pong (Tier 1)** to the **Golden Ball (Tier 11)**. Merging two **Golden Balls** triggers a **+1,000 × combo** jackpot confetti supernova!

If any settled ball stays above the **sport-themed top foul boundary line** for **2.15 seconds**, the referee blows the whistle (`Out of Bounds`).

### Controls

| Platform | Aim | Drop | Cancel / Pause |
| --- | --- | --- | --- |
| **iPhone / Android / Touch** | Drag across the screen | Lift finger | Drag above the drop zone to cancel |
| **Desktop (Mouse)** | Move pointer over arena | Click | `Esc` or `P` to pause |
| **Desktop (Keyboard)** | `←` / `→` or `A` / `D` | `Space`, `Enter`, or `↓` | `M` to mute all audio |

### Full-Screen Mobile HUD
- **Top-Left:** Frosted circular **Pause (`II`)** and **Sound** buttons.
- **Top-Center:** Frameless hero **Score** with compact gold crown **Best** readout directly below.
- **Top-Right:** Floating circular **Next Ball** bubble.
- **Active Alerts:** Minimal pill badges appear only during **Combo chains (`×2!`–`×5!`)**, non-classic **Physics Feel**, or **Foul Line countdowns**.

### Settings (Persisted Locally)
- **Sport Sound Effects:** On/Off toggle, volume slider, and **`Test`** button (plays real `bounce` → `power` → `merge` recordings for your current sport stage).
- **Stage Ambience:** On/Off toggle & volume slider (cozy looping venue audio on supported stages such as **Bowling Alley**).
- **Physics Feel:** `Classic` · `Bouncy` · `Floaty`.
- **3D Camera:** `Dynamic` (full living 3D orbit/tilt) · `Subtle` (gentle motion) · `Locked` (fixed camera angle).
- **Drop Line:** `Animated` (laser + gliding chevrons) · `Shadow` (subtle contact beam) · `Off`.
- **Landing Spot:** `Animated` (rotating 4-arc target reticle) · `Shadow` (grounded shadow ellipse) · `Off`.
- **Screen Shake:** On/Off toggle.
- **Reset Best:** Safe 2-tap confirm.

### 11-Tier Ball Roster & Economy Table

Logical inner arena width = **`396px`** (`WORLD_W 420 − 2 × WALL 12`).

| Tier | Ball | Radius (`px`) | `%` Width | PPE Cost (`2^tier`) | Merge Points | Personality | 3 Contextual SFX | Variants B & C (Cosmetic Skins) |
| :-: | --- | :-: | :-: | :-: | :-: | --- | --- | --- |
| 1 | **Ping Pong** | `13` | `6.6%` | `1` | `2` | Hyper Rookie | Bounce / Paddle Smash / Merge | Pro Pearl White · Spin Trainer |
| 2 | **Golf** | `17` | `8.6%` | `2` | `4` | Chill Gentleman | Bounce / Driver Crack / Cup Drop | Emerald Tour Stripe · High-Vis Gold |
| 3 | **Tennis** | `22` | `11.1%` | `4` | `8` | Fierce Ace | Racket Pop / Net Cord & Serve Grunt / Merge | Grand Slam Red-Yellow · Cyber Volt |
| 4 | **Baseball** | `27` | `13.6%` | `8` | `16` | Cheeky Slugger | Glove / Bat Crack / Merge | Sandlot Double-Stitch · Night Neon |
| 5 | **8-Ball** | `34` | `17.2%` | `16` | `32` | Cool Slickster | Clack / Break Shot / Merge | Golden 8-Stripe · Shibuya Shades |
| 6 | **Bowling** | `41` | `20.7%` | `32` | `64` | Goofy Heavy | Roll / Pin Knock / Strike | Cosmic Galaxy · Kingpin Cherry |
| 7 | **Volleyball** | `49` | `24.7%` | `64` | `128` | Sunny Optimist | Bump / Spike / Merge | Haikyuu Classic White · Sunset Coral |
| 8 | **Soccer** | `58` | `29.3%` | `128` | `256` | Fierce Captain | Kick / Goalpost Ring / Goal Cheer | Champions Starball · Fever Wave |
| 9 | **Basketball** | `68` | `34.3%` | `256` | `512` | Showtime Star | Dribble / Squeak + Swish / Merge | ABA Tri-Color · Mamba Black & Gold |
| 10 | **Beach Ball** | `79` | `39.9%` | `512` | `750` | Silly Party | Bop / Water Splash / Merge | Tropical Watermelon · Sunset Boardwalk |
| 11 | **Golden Ball** | `91` | `46.0%` | `1,024` | `1,000` | Trophy Legend | Bell / Achievement Fanfare / Jackpot | Full Laurel Wreath · Royal Crimson Sash |

> *Why `[13..91]`?* Official *Suika Game* spans `5.9%–46.3%` of container width. Our tuned curve matches that golden ratio while shrinking Tiers 1–4 by `2–5px` compared to early builds so small balls slip smoothly into crevices around giants and leave fair breathing room for future character specials.

### 11 Real Three.js 3D Cel-Shaded Arenas

| Stage | Foul Line Theme | Key 3D Geometry & Live Reactivity |
| --- | --- | --- |
| **Ping Pong Hall** | `NET CORD` | 3D blue tournament table, legs, woven net, crossed wall paddles, 3 swinging 3D Edison bulbs |
| **Golf Green** | `OB ROPE` | Undulating 3D striped fairway hills, sand bunker, waving 3D `"18"` pennant flag, cel trees & clouds |
| **Center Court** | `NET TAPE` | 3D hardcourt & terracotta apron, net/posts/headband, umpire chair, tiered stadium bowl & lights |
| **Ballpark Diamond** | `HOME RUN LINE` | 3D infield clay diamond, pitcher's mound, bases, Green Monster wall (`325`), twilight bleachers |
| **Billiard Lounge** | `HEAD STRING` | 3D emerald baize pool table, beveled mahogany rails, 6 pockets, 2 swinging Tiffany brass lamps |
| **Bowling Alley** | `FOUL LASER` | 3D oiled maple lanes, neon gutters, **10 scattering 3D bowling pins**, **live 3D LED jumbotron** & alley ambience |
| **Beach Volley** | `NET ANTENNA` | 3D sand court, yellow-taped net & antennas, animated 3D vertex ocean waves & sunset sky |
| **Soccer Pitch** | `TOUCHLINE` | 3D mown pitch with penalty box, **3D box goal frame with billowing net**, curved stadium roof & stands |
| **Hardwood Court** | `SHOT CLOCK` | 3D maple court with key/3-pt arc, **3D backboard/rim & swishing net**, rafters & sweeping spotlights |
| **Summer Boardwalk** | `SWIM ROPE` | 3D pier deck & railings, tilted 8-panel beach umbrella, swaying 3D bunting flags & ocean waves |
| **Champion Arena** | `FINISH RIBBON` | 3D crimson/gold marble floor, 6 fluted columns, 3D stepped podium (`1·2·3`), spotlights & floating 3D confetti |

---

## Part 2 — Game Economy & Next-Ball Spawn Engine

### Binary Merge Economy (`PPE` — Ping Pong Equivalents)
Every ball represents `2^tier` starter Ping Pong balls:
- `Ping Pong` = `1 PPE`, `Golf` = `2 PPE`, ..., `8-Ball` = `16 PPE`, ..., `Golden Ball` = **`1,024 PPE`**.
- **Spatial Compression:** A Ping Pong occupies `π × 13² ≈ 531 px²` (`531 px²/PPE`), while a Golden Ball occupies `π × 91² ≈ 26,016 px²` (**`25.4 px²/PPE`** — a **`20.9×` compression incentive** rewarding merges!).

### Tetris Randomizer Research & Why Pure RNG Feels Bad
| Randomizer | Max Flood | Max Drought | Predictability | Verdict for *Sports Merge!* |
| --- | :-: | :-: | --- | --- |
| **Pure `Math.random()`** | Infinite | Infinite | Chaotic | **Bad:** allows 8-Ball clusters and 18-drop Ping Pong droughts |
| **Guideline `7-Bag`** | `2` | `12` | High (card-counting) | Good, but rigid for weighted 5-tier drop economies |
| **TGM3 `35-Pool` + History + Drought** | Low | Hard-capped | Organic & fair | **Best fit** — adapted into our **Seeded 25-Ball TGM-Pool** |

### *Sports Merge!* Seeded 25-Ball TGM-Pool Specification (Implemented in `index.html`)
- **PRNG:** `mulberry32` seeded per run (`runSeed`). Future **1v1 Versus** passes the exact same `runSeed` to both Player & CPU so piece queues are 100% identical!
- **Base Pool (`25` slots):** `[7, 7, 5, 4, 2]` → **`28%` Ping Pong, `28%` Golf, `20%` Tennis, `16%` Baseball, `8%` 8-Ball** (`3.92 PPE/drop`, ~`261` drops per `1,024 PPE` Golden Ball).
- **Hard Drought Caps:** `[7, 7, 9, 12, 20]` drops maximum without seeing each tier (once unlocked by warmup).
- **Anti-Flood History Rules (6 rerolls, 4-drop history buffer):**
  1. Warmup ramp: `drops < 4 → Tiers 0..2`, `drops < 8 → Tiers 0..3`, `drops >= 8 → Tiers 0..4`.
  2. Opening pair (`drops === 1`) never duplicates the first ball.
  3. **Zero 3-in-a-row** identical balls.
  4. **Zero back-to-back 8-Balls** (`Tier 4, Tier 4`).
  5. **Anti-blocker cluster:** rejects `Tier >= 3` when 2 of the last 3 drops were already `Tier >= 3`.
- **TGM3 Drought-Weighted Replenishment:** Each drawn slot is refilled with the tier maximizing `((drought + 1) × baseWeight) / (currentPoolCount + 1)`, keeping proportions anchored without rigid card-counting.

### Score & Hype Economies
- **Score:** `info.score × min(combo, 5)` inside a `1.45s` combo chain window. Jackpot (merging two Golden Balls) awards `1,000 × min(combo, 5)`.
- **Future Hype Meter (`0 → 100%`):** Fills on every merge (faster on combos `×2+`), tuned so players trigger **1 Active Special every ~14–18 seconds**.

---

## Part 3 — 3-Layer Modular Specials System & Non-Round Special Balls

Designed so **any character** can play **any stage** cleanly in **1v1 Versus** (both players share the exact same Stage Passive, making matchups fair and exciting):

### Layer 1: Symmetric Stage Passives (Optional `Arena Rules: On / Classic`)
| Stage | Environmental Rule (Affects Both Players Equally) |
| --- | --- |
| **Ping Pong Hall** | *Fast Table Rally:* Slightly crisper floor bounce & faster drop cooldown |
| **Golf Green** | *Fairway Slope:* Subtle micro-roll drift toward center on slow settled balls |
| **Center Court** | *Net Cord Cushions:* Elastic walls return crisp cross-court bounces |
| **Ballpark Diamond** | *Power Alley:* Merges inside the center lane grant `+15%` bonus Hype |
| **Billiard Lounge** | *Bank-Shot Cushions:* High horizontal friction preserves bank-shot spin |
| **Bowling Alley** | *Oiled Maple Lane:* Low floor sliding friction makes piles rearrange smoothly |
| **Beach Volley** | *Soft Sand Cushion:* Gentle dampened landings reduce accidental pop-outs |
| **Soccer Pitch** | *Stadium Tail-Wind:* Periodic gentle cross-breeze cycles every `20s` (telegraphed!) |
| **Hardwood Court** | *Fast-Break Clock:* Combo window extends `+0.35s` for high-speed chains |
| **Summer Boardwalk** | *Lagoon Updraft:* Tiny gravity softening (`-8%`) keeps combos airy |
| **Champion Arena** | *Grand Finals Regulation:* Pure neutral physics — standard tournament rules |

### Layer 2: Universal Character Passives (Always-On Subtle Perks)
| Character | Passive Trait (Works on All Balls) |
| --- | --- |
| **Ping Pong Ace** | Slightly faster drop cooldown (`-8%`) |
| **Tour Golfer** | Tighter aim reticle preview (shows settled contact drift) |
| **Tennis Pro** | Crisp wall-bank bounces grant `+10%` Hype |
| **Baseball Slugger** | Higher merge knock-impulse clears tight jams easier |
| **Billiard Hustler** | Low rolling friction on small balls for crevice slipping |
| **Lane Bowler** | Heavy momentum transfer when dropping onto settled piles |
| **Volley Setter** | Extra `+0.25s` combo decay grace window |
| **Soccer Captain** | Combos of `3×+` give a subtle Hype surge |
| **Basketball Star** | Consecutive drops in the same lane build a `Hot Hand` score bump |
| **Beach Surfer** | Softened foul-line timer (`+0.3s` buffer before whistle) |
| **World Champion** | Slight visual crown aura & `+5%` Hype on `Tier >= 6` merges |

### Layer 3: Board-Wide Character Active Specials (100% Hype)
| # | Character | Active Special | Board-Wide Effect |
| :-: | --- | --- | --- |
| 1 | **Ping Pong Ace** | *Rally Floor-Bounce* | Elastic floor shockwave gently hops all balls to unlock fresh merges |
| 2 | **Tour Golfer** | *Chip Wedge Re-Drop* | Scoops the 2 highest balls and lobs them back into clean open arcs |
| 3 | **Tennis Pro** | *Diagonal Power Serve* | Blasts a corner wind lane whipping light/mid balls toward matching pairs |
| 4 | **Baseball Slugger** | *Cleanup Bat Swing* | Sweeps a giant bat across mid-board; sends loose hazard ball to rival in Versus |
| 5 | **Billiard Hustler** | *Slingshot Cue Shot* | Turns next drop into a ricochet laser bank-shot piercing tight crevices |
| 6 | **Lane Bowler** | *Gutter-to-Strike Plow* | Rolls a ghost bowling ball across the floor, reshuffling the whole pile |
| 7 | **Volley Setter** | *Set & Mid-Air Merge* | Slow-mo hangtime (`1.5s`) pulls top matching pairs together |
| 8 | **Soccer Captain** | *Corner-Cross Wind Gust* | Curling gust from left/right slides all balls into matching clusters |
| 9 | **Basketball Star** | *Meteor Slam Dunk* | Next dropped ball slams down and upgrades first smaller ball hit `+1` tier |
| 10 | **Beach Surfer** | *Tidal Wave Buoyancy* | Floods half-tank for `2.2s` so small balls float cleanly above giants |
| 11 | **World Champion** | *Golden Wildcard* | Next drop becomes a Crown Orb merging with *any* ball (`+1` tier) |

### Outside-the-Box Non-Round Special Balls
- **Hockey Puck** (low-friction beveled rounded-rectangle disk, `μ = 0.04`):
  - *Endless:* *Power-Play Wedge* — slides between jammed spheres to break deadlocks.
  - *1v1 Versus:* *Frozen Blocker* — rival hazard cleared by `2` adjacent merges.
- **American Football** (prolate oval capsule with erratic wobble-bounce torque):
  - *Endless:* *Hail Mary Wildcard* — settles for `1.2s`, flashes **`TOUCHDOWN!`**, upgrades 1 touching neighbor `+1` tier.
  - *1v1 Versus:* Risk/reward fumble lob triggered on `4×` combos.

---

## Part 4 — Free-to-Play Cosmetic Catalog ("League of Legends" Model)

Zero pay-to-win, zero energy timers, zero forced mid-run ads:
1. **Ball Skin Sets** *(Variants B & C for all 11 tiers are ALREADY coded in `drawBallBase()`!)*
2. **Purchasable 3D Arena Background Skins** *(Engine hook live via `save.arenaSkins` + `Arena3D.setStage(stageId, skinId)` + `SKIN_OVERRIDES` in `arena3d.js`!)* — e.g., *Tokyo Midnight Bowling*, *Wimbledon Grass Center Court*, *Cyber Grid Basketball*, *Sunset Lagoon Beach*, *Royal Obsidian Finals*.
3. **Character Skins & Hype Cut-Ins** (Blender `.glb` models imported into Three.js later).
4. **Drop Line & Reticle VFX Themes** (Laser Katana, Comet Trail, Pixel Retro, Chalk).
5. **Foul-Line & Jumbotron Banner Packs**.

---

## Part 5 — Confirmed Design Choices vs. Pending Open Decisions

### Confirmed Decisions (Locked)
- **Stage Art Direction:** Restored the **11 illustrated anime + cel-shaded stages (`stages/*.jpg`)** as the default full-bleed background so stage art matches the balls cleanly (`arena3d.js` Three.js prototype remains archived in repo, disabled). True layered 3D depth will be built on top of the illustrated art style later rather than replacing it with mismatched primitives.
- **Playable Modes:** **Single Player · 1v1 Rival Campaign** (90s timed matches across all 11 rivals sharing the exact seeded TGM-Pool RNG) and **Endless Play**, both with **11 playable characters**, **Hype Meter (`0–100%`)**, **11 board-wide Active Specials**, and toggleable **11 symmetric Stage Passives**.
- **UI/UX:** Full-screen edge-to-edge mobile layout (`100dvw × 100dvh`), frameless floating in-world HUD inside the top sky, sleek frosted-glass sheets, zero bottom hint caption.
- **Spawn Engine:** Seeded 25-Ball **TGM3-Pool** with anti-flood history rerolls and hard drought caps.
- **Audio:** Zero background music; **37 real contextual sport SFX + 1 ambience (`38` MP3s)** with per-action triggers (`bounce` / `power` / `merge` / `net` / `whistle` / `crowd` / `applause`).
- **Default Ball Art:** Variant A locked; Ping Pong is matte 3-star orange; Tier 11 renamed **`Golden Ball`**; radii tuned to **`[13..91]`**.
- **Pricing Model:** 100% Free-to-Play, cosmetic-only (skins, 3D arenas, VFX).

### Pending Open Decisions (To Lock Before Building M2–M4)
| Decision | Options | Recommended Default |
| --- | --- | --- |
| **Passives Scope** | **3-Layer** (Stage + Char Passive + Active) vs **2-Layer** (Active only) | Keep **3-Layer** in Casual/Story; offer `Arena Rules: Classic` toggle |
| **Ranked Versus Rules** | Stage Passives ON vs Neutral (`Champion Arena` physics) | Ranked = Neutral option; Casual = Full Stage Passives |
| **Solo Catalyst Nudge** | Pure TGM-Pool vs subtle board-aware Ping Pong rescue when pile > 78% | Keep pure TGM-Pool in Versus; test subtle rescue in Story/Endless |
| **Versus Garbage Attacks** | None (score/survival race) vs light Hockey Puck blockers | Light thawed-in-2-merges Hockey Puck blockers on `3×+` combos |
| **Mobile 1v1 Layout** | Split-screen side-by-side vs full-screen player + mini live rival pip | Full-screen player + sleek corner mini-rival card on phones |
| **Special Balls Default** | Always rare random vs toggleable mutator | Toggleable mutator in Endless; earned in Story & Versus combos |
| **Unlock Currency** | Pure milestones vs soft earnable Coins + cosmetic IAP Gems | Earnable **Stars/Coins** for characters; optional Gems for cosmetics only |

---

## Part 6 — Developer Technical Reference & App Store Roadmap

### Repository Layout
```text
sports-merge/
├── index.html                  # Full-screen shell, physics engine, 2D cel balls, TGM-Pool RNG, 38-SFX engine
├── arena3d.js                  # Three.js WebGL 3D cel-shaded engine (all 11 arenas + skin overrides)
├── vendor/three.module.min.js  # Locally vendored MIT Three.js r170 (offline/App Store safe)
├── sfx/                        # 37 trimmed sport SFX + looping amb_bowling.mp3 (~273 KB)
├── stages/                     # Original concept illustrations (kept as reference assets)
├── DESIGN_AND_DEV_GUIDE.md     # This canonical player & developer reference guide
└── README.md                   # Quickstart, audio credits & build history
```

### Extending `arena3d.js` (Adding a New 3D Arena Skin or Blender `.glb`)
1. Add a key `'stageId:skinName'` inside `SKIN_OVERRIDES` in `arena3d.js`.
2. Pass `skinId` via `save.arenaSkins[stageId] = 'skinName'` and `Arena3D.setStage(stageId, skinId)`.
3. For sculpted characters or complex props later, export `.glb` from **Blender** and load via Three.js `GLTFLoader` straight into any stage `THREE.Group`.

### `localStorage` Schema (`sports_merge_save_v4`)
```json
{
  "best": 0, "bestTier": 0, "stageId": "soccer",
  "sfxOn": true, "sfxVol": 90, "ambienceOn": true, "ambienceVol": 55,
  "shake": true, "guideMode": "animated", "landingMode": "animated",
  "camera3d": "dynamic", "arenaSkins": {}, "ballSkins": {}, "mode": "classic"
}
```

### Phased App Store Roadmap
- **M1 (Done ✅):** Physics audit, 38 real contextual SFX, illustrated cel-shaded stages restored (pixel-aligned live Bowling LED wall), full-screen mobile UI, Seeded TGM-Pool spawn engine, `[13..91]` ball sizes, Golden Ball & matte 3-star Ping Pong.
- **M2 (Done ✅):** Hype Meter (`0–100%`), all **11 playable characters** (universal Passives + board-wide Active Specials), and **11 toggleable symmetric Stage Passives**.
- **M3 (Done ✅ — First Playable):** **Single Player · 1v1 CPU Rival campaign** (shared `runSeed`, live VS bar, mutual Pressure events, KO/Time win detection, persistent `storyWins`, `Next Rival →`).
- **M4 (Next):** Non-round Special Balls (**Hockey Puck** & **American Football** colliders), live mini-rival canvas simulation, and deeper UI/UX polish pass.
- **M5:** ES Module refactor + layered 3D depth over illustrated stage style / Blender `.glb` character rigs + Cosmetic Shop UI (unlocking Variants B/C & Arena Skins).
- **M6:** **Capacitor** wrap for iOS & Android + native Haptics + safe-area polish + **StoreKit 2 / Google Play Billing** + App Store submission.
