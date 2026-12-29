# Map Animation Skill — Animated History & War Maps for YouTube Shorts and Long-Form Videos

**Create accurate, narration-synced map animation videos**: animated war maps,
history map Shorts, long-form history documentaries, empire and battle map
animations with fly-to camera movement, border draw-on, soft-light textured
fills, background desaturation, travelling route icons, territory highlight
pulses, symbol/icon pops and karaoke captions — using only open-licensed map
data (MapLibre GL JS + Protomaps/OpenStreetMap, Natural Earth). An AI-agent
skill for faceless YouTube documentary and history channels. **Not only
Shorts**: the same method serves long-form YouTube videos (16:9) and other
formats/platforms, with pacing and safe zones adapted per format.

## Versions in this repository (current best first)

- **v4 — CURRENT BEST / BASE (repository root)** — approved baseline
  (2026-12-29), proven on a Vikings demo: 18.2s, 1080x1920, judged better
  than v3. Start here: [SKILL.md](SKILL.md). Detail, techniques and the
  demo-v4 app template: [v4/](v4/) ([v4/SKILL.md](v4/SKILL.md)).
- **v3 — previous baseline (archived in [v3/](v3/))** — approved 2026-12-29,
  proven on a Maginot Line / Fall Gelb (May 1940) demo: 18.4s, 1080x1920.
  Superseded by v4; kept intact below for reference, comparison and restore.
  See [v3/README.md](v3/README.md).

## What this map animation skill does

- **Step-by-step map storytelling** — every place named in the narration gets
  a camera fly-to/zoom, a color-change highlight pulse, a marker and an
  on-screen label or fact card, synced within ±0.3 seconds of the spoken name
- **Border draw-on + soft-light fill** — a territory outline draws itself,
  then a textured fill settles while the background desaturates for focus
- **Route mask-reveal** — dashed routes draw themselves while an icon
  (longship, ship, unit) travels along the path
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

- `SKILL.md` — **v4 current base skill** (workflow, rules, QA checklist)
- `v4/` — v4 detail: `v4/SKILL.md`, techniques/lifecycle reference,
  demo-v4 app template, scripts
- `v3/` — archived previous baseline: v3 `SKILL.md`, references, templates
  (beat sheet + demo-v3 app), scripts
- `skill.yaml` — skill metadata (v4)
- `references/`, `templates/beat-sheet-template.md`, `scripts/` — shared
  references and tools originating from v3, still valid under v4
  (`references/v4-experiments.md` is the historical log that led to v4)

## Restore / install

Copy this folder to `~/workspace/custom-skills/map-animation/` in a Muse
workspace (v4 base at root, v4 detail in `v4/`, v3 archive in `v3/`). The
skill is then discoverable by searching "map animation". Large map data is
intentionally not included; the template READMEs explain where to fetch it
(open data only).

## Baseline rule

The current base is **v4**. New experiments must not overwrite it; build them
beside it and promote only after being judged better and explicitly
approved. Keep developing map animation quality in judged steps.

## FAQ

**How do you animate a map for a history Short?**
Plan beats from the narration, verify every date/border/coordinate against
sources, render an open-data basemap with MapLibre, choreograph fly-to camera
moves to each named place, add border draw-on, brief icon pops and highlight
pulses with a strict element lifecycle, then QA the output frame by frame.

**Is the map data free for monetized YouTube videos?**
Yes — OpenStreetMap data under ODbL with visible attribution, and Natural
Earth public-domain data. Avoid Mapbox/Esri/Google imagery screenshots.

Keywords: map animation, animated map, war map animation, history map,
empire map, battle map, YouTube Shorts, long-form documentary, faceless
documentary, MapLibre, OpenStreetMap, geography animation, animated history
video, AI agent skill.
