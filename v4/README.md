# Map Animation v4 — Animated History & War Maps (Shorts + Long-Form YouTube)

**v4 of the map animation skill**: accurate, narration-synced animated war
maps, history map videos, empire/battle map animations for **YouTube Shorts
(9:16), long-form YouTube videos (16:9)** and other formats/platforms.
Approved 2026-12-29 after the Vikings demo — *"The Vikings didn't just raid.
They redrew the map."* (18.2s, 1080×1920) — judged better than v3.

**v4 is now the current best / base method**: the repository root
[../SKILL.md](../SKILL.md) is the v4 baseline skill, and this `v4/` folder
holds its detail, techniques and templates. The previous v3 baseline is
archived intact in [../v3/](../v3/) for reference and restore.

## What v4 adds over v3

Tutorial-learned techniques (CapCut/GEOlayers/Premiere tutorials, principles
only, own implementation) on top of the full v3 method:

- **Trim-path border draw-on** — territory outline draws itself, then fill
- **Soft-light textured fill** — parchment texture shows through colour
- **Background desaturation** — rest of map mutes while subject highlights
- **Route mask-reveal + travelling icon** — dashed route draws itself while
  a longship/ship icon travels along it, rotating with the path
- **Leader-line label chips**, **0.7s fade envelopes**, **cubic ease**
  everywhere, **vignette + glow** polish
- **Format flexibility** — Shorts and long-form: same accuracy, licensing
  and element-lifecycle rules; pacing, aspect ratio and safe zones adapt

Everything from v3 remains: fly-to camera synced ±0.3s to narration,
highlight pulses, symbol/icon pops mid-territory, strict element lifecycle
(nothing lingers start-to-end), karaoke captions, source-verified dates/
borders/coordinates, dashed "approx." routes, open-licensed map data only
(MapLibre GL JS + Protomaps/OpenStreetMap ODbL with attribution, Natural
Earth) — safe for monetized videos.

## Contents

- `SKILL.md` — the v4 skill (method, format rules, QA checklist)
- `references/` — v4 technique notes and the Vikings element-lifecycle table
- `templates/demo-v4-app/` — Vikings demo app template (no large data)
- `scripts/` — ambience/SFX generator

## Restore / install

Copy the repository root to `~/workspace/custom-skills/map-animation/` in a
Muse workspace; v3 is at the root, v4 in `v4/`. Large map data (PMTiles
extract, region polygons, glyph fonts) is intentionally not committed —
`templates/demo-v4-app/README.md` explains how to fetch/regenerate it from
open data.

Keywords: map animation, animated map, war map animation, history map,
empire map, battle map, Vikings map, YouTube Shorts, long-form documentary,
faceless YouTube, MapLibre, OpenStreetMap, geography animation, AI agent skill.
