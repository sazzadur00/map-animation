# Map Animation Skill — Animated History & War Maps for YouTube Shorts and Long-Form Videos

**Create accurate, narration-synced map animation videos**: animated war maps,
history map Shorts, long-form history documentaries, empire and battle map
animations with fly-to camera movement, territory highlight pulses,
symbol/icon pops and karaoke captions — using only open-licensed map data
(MapLibre GL JS + Protomaps/OpenStreetMap, Natural Earth). An AI-agent skill
for faceless YouTube documentary and history channels. **Not only Shorts**:
the same method serves long-form YouTube videos (16:9) and other
formats/platforms, with pacing and safe zones adapted per format.

## Versions in this repository

- **v3 (repository root)** — approved baseline (2026-12-29), proven on a
  Maginot Line / Fall Gelb (May 1940) demo: 18.4s, 1080×1920. Kept intact
  for comparison and fallback. Start at [SKILL.md](SKILL.md).
- **v4 ([v4/](v4/))** — approved 2026-12-29, proven on a Vikings demo
  (18.2s, 1080×1920) and judged better than v3. Adds trim-path border
  draw-on, soft-light textured fill, background desaturation, route
  mask-reveal with travelling icon, leader-line labels, 0.7s fades, cubic
  ease, vignette/glow, and explicit Shorts + long-form format flexibility.
  Current preferred method: [v4/SKILL.md](v4/SKILL.md).

## What this map animation skill does

- **Step-by-step map storytelling** — every place named in the narration gets
  a camera fly-to/zoom, a color-change highlight pulse, a marker and an
  on-screen label or fact card, synced within ±0.3 seconds of the spoken name
- **Symbol/icon pops** — when an army, empire or faction is mentioned, its
  icon pops up in the middle of its territory for ~1 second, then disappears,
  so viewers instantly know whose territory it is
- **Element lifecycle** — no arrow, line, label or icon lingers across the
  whole video; each element enters for its beat, does its job, and clears,
  keeping the animated map clean and constantly moving
- **Historical accuracy first** — source-verified dates, dated historical
  borders, checked coordinates, dashed "approx." routes; disputed numbers are
  never stated as exact, because map errors destroy viewer trust
- **Open-source map pipeline** — MapLibre GL JS with Protomaps/OpenStreetMap
  (ODbL, attribution shown) and Natural Earth data; no Mapbox/Esri/Google
  screenshot assets, no tile scraping, safe for monetized videos
- **Karaoke captions & fact cards** — word-timed captions with the spoken
  word highlighted, big year/number cards, constant motion, no static frames

## Who it is for

Faceless YouTube creators making history videos, war map animations,
ancient empire maps, World War I / World War II battle maps, geography facts
and animated documentaries — Shorts and long-form — for a US/English audience.

## Contents

- `SKILL.md` — v3 baseline skill (workflow, rules, QA checklist)
- `v4/` — v4 skill: `v4/SKILL.md`, references, demo-v4 app template, scripts
- `skill.yaml` — skill metadata
- `references/` — production guide summary, element-lifecycle template,
  data sources & licences, v4 experiment notes (now realised in `v4/`)
- `templates/` — beat-sheet template and the demo-v3 app template
- `scripts/` — ambience generator and QA check (ffprobe + contact sheet)

## Restore / install

Copy this folder to `~/workspace/custom-skills/map-animation/` in a Muse
workspace (v3 at root, v4 in `v4/`). The skill is then discoverable by
searching "map animation". Large map data is intentionally not included;
the template READMEs explain where to fetch it (open data only).

## Baseline rule

New experiments must not overwrite an approved version. v4 was added beside
v3 only after being judged better and explicitly approved; keep developing
map animation quality in judged steps.

## FAQ

**How do you animate a map for a history Short?**
Plan beats from the narration, verify every date/border/coordinate against
sources, render an open-data basemap with MapLibre, choreograph fly-to camera
moves to each named place, add brief icon pops and highlight pulses with a
strict element lifecycle, then QA the output frame by frame.

**Is the map data free for monetized YouTube videos?**
Yes — OpenStreetMap data under ODbL with visible attribution, and Natural
Earth public-domain data. Avoid Mapbox/Esri/Google imagery screenshots.

Keywords: map animation, animated map, war map animation, history map,
empire map, battle map, YouTube Shorts, long-form documentary, faceless
documentary, MapLibre, OpenStreetMap, geography animation, animated history
video, AI agent skill.
