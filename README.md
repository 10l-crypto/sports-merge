# Sports Merge!

A playful, cartoon, cel-shaded Suika/Watermelon-style merge game featuring **11 sports balls**, **11 sport-themed animated stages**, **distinct ball personalities**, and a **dual Web Audio + HTML5 PCM-WAV sound engine**.

## Play
Open `index.html` directly in any modern browser—no build step or dependencies required (Tailwind styling loads from the allowlisted CDN; the game canvas and audio engine are 100% self-contained).

Or serve locally:
```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Features
- **11-Tier Ball Squad** (each with its own personality, idle expression, and reaction):
  Ping Pong → Golf → Tennis → Baseball → 8-Ball → Bowling → Volleyball → Soccer → Basketball → Beach Ball → Gold Cup
- **11 Bespoke Animated Stages** (one arena and melody per ball):
  Ping Pong Hall, Golf Green, Center Court, Ballpark Diamond, Billiard Lounge, Bowling Alley, Beach Volley, Soccer Pitch, Hardwood Court, Summer Boardwalk, Champion Arena
- **Alive Expressions**: Gaze tracking, hit anticipation, sweat drops, `> <` winces, dizzy spirals + stars, cheering merges, and random blinking
- **Controls**:
  - Desktop: Move mouse to aim, click to drop (or `←` / `→` / `A` / `D` + `Space` / `Enter`)
  - Touch / Mobile: Drag finger to aim, lift to drop
- **Settings**: Independent SFX & Music toggles/sliders, test buttons, Physics Feel (`Classic` / `Bouncy` / `Floaty`), Screen Shake, Aim Guide, and saved best score (`localStorage`)
