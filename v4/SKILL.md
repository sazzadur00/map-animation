---
name: map_animation_v4
description: "Create accurate history and war map animation videos — YouTube Shorts (9:16) AND long-form YouTube videos (16:9) and other formats/platforms — with narration-synced fly-to camera, trim-path border draw-on, soft-light textured fills, background desaturation, route mask-reveal with travelling icons, symbol pops, element lifecycles and karaoke captions, using only open-licensed map data."
version: "v4 approved 2026-12-29 (Vikings demo, judged better than v3)"
---

# Map Animation v4

## Status

- v4 was approved by the user on 2026-12-29 after the Vikings demo
  (`vikings-demo-v4.mp4`, 18.2s, 1080x1920), judged better than v3 with no
  problems. It combines the v3 approved baseline (repo root `../SKILL.md`)
  with tutorial-learned techniques, implemented in our own style.
- v4 is the current best/base: the repository root `../SKILL.md` is the v4
  baseline skill; this folder holds v4 detail/templates. The previous v3
  baseline is archived intact in `../v3/` for comparison and fallback.
- Keep developing in small judged steps: present each new version, and only
  promote it after the user approves it as better.

## Format flexibility — not only Shorts

Videos are **not** only Shorts. The same method serves:

- **Shorts / vertical (9:16, 1080x1920)**: ≤20–60s, hook in first 2s,
  45–55 words per 20s, beats of 1.5–2.5s, karaoke captions in the Shorts
  safe zone, one fact card at a time.
- **Long-form YouTube (16:9, 1920x1080)**: chaptered story, slower beat
  pacing (3–6s per beat is fine), wider establishing shots, more labels may
  coexist briefly, captions optional/smaller, date counter and persistent
  legend allowed when the story needs them — but elements still enter and
  clear per beat; nothing decorative lingers for the whole video.
- **Other formats/platforms** (square, 4:5, etc.): reframe camera targets
  and safe zones for the aspect ratio; keep the same beat sheet, accuracy
  and lifecycle rules.

Adapt narration length, beat count, icon size (% of frame width) and text
size to the format. Accuracy, licensing and lifecycle rules never change.

## Everything from v3 still applies

Read the root `../SKILL.md` (v4 base, includes the full v3 rules) first. In particular: verify every fact/date/border/
coordinate against sources; dated historical borders; dashed "approx."
routes; disputed numbers approximate or omitted; source line at the end;
open-licensed data only (MapLibre + Protomaps/OpenStreetMap ODbL with
attribution in every frame, Natural Earth public domain, Cliopatria CC BY);
never Mapbox/Esri/Google screenshots, Telegram/Freepik packs, or OSM tile
scraping; fly-to arrival synced ±0.3s to the spoken place name; highlight
pulse; symbol pop mid-territory ~0.8–1.1s; element lifecycle with written
in/out times and a clean map between beats; constant motion; karaoke
captions; QA gate before delivery.

## New in v4 (tutorial-learned, own implementation)

Learned from the user-supplied CapCut tutorial (DreamLife Edits
EoJXE1DidVs) plus GEOlayers/Premiere tutorials — principles only, no copied
assets, layout or wording. Reject tutorial habits: screenshot basemaps,
asset packs of unknown accuracy, manual alignment by eye, persistent
elements, removed attribution, wrong-year data labels.

- **Trim-path border draw-on**: the region outline stroke draws itself
  (SVG `stroke-dashoffset` with `pathLength`) over ~1–1.5s, then the fill
  settles. Use for introducing a territory/region.
- **Soft-light textured fill**: fill uses `mix-blend-mode: soft-light` plus
  a hatch/paper texture so the parchment basemap shows through the colour.
- **Background desaturation focus**: during a highlight beat, drop basemap
  saturation (CSS `saturate(~0.45–0.6)`) so the subject pops; restore after.
- **Route mask-reveal + travelling icon**: dashed route draws itself while
  an icon (e.g. longship) travels along it, rotating to the path tangent;
  route labelled "route approx." when schematic.
- **Leader-line label chips**: thin line draws from marker to a label chip,
  text pops in; chip clears with the beat.
- **0.7s fade envelopes** as the default element entrance/exit, inside the
  v3 lifecycle rules.
- **Cubic ease everywhere**: easeInOutCubic for camera and reveals,
  easeOutCubic for push-ins. Never linear.
- **Vignette + glow polish**: subtle vignette; drop-shadow glow on
  outlines, routes and icons. Keep tasteful, never obscuring labels.

## Renderer

- Start from [templates/demo-v4-app/](templates/demo-v4-app/), adapted from
  the Vikings demo. Deterministic frame rendering: page exposes
  `window.__setFrame(t)`, `window.__map`, `window.__loaded`; `render.mjs`
  captures stills/full frames with headless Chrome. Judge stills first —
  full capture takes minutes on CPU.
- Needs `maplibre-gl`, `pmtiles`, `puppeteer-core`, local glyph fonts, a
  Protomaps PMTiles extract for the region (range-request extract, record
  bbox/zoom/source), and region polygons (Natural Earth, simplified) as
  `regions.json`. Large data is not committed; see the template README.
- For 16:9 long-form, set viewport 1920x1080 and reframe camera targets;
  the overlay/lifecycle system is aspect-agnostic.

## Accuracy notes from the Vikings proof

- Lindisfarne 793; Paris 845 (Ragnar attribution is saga tradition — omit
  or label as tradition); Iceland c.874, Greenland c.985 ("around"/"c.").
- A region (e.g. Scandinavia) is highlighted as a region — never invent a
  unified empire border. Suppress modern country/city labels in the style.
- Sea routes schematic, dashed, "route approx." Coordinates verified via
  OSM Nominatim. Icons are original vectors. No Nazi symbols, ever.

## QA gate

Same as v3: ffprobe (duration/resolution/fps/audio), contact sheet visually
inspected, element lifecycle audit against frames, accuracy audit (borders,
dates, labels, coordinates, approx markings, attribution, source line),
caption sync, safe zones for the target format, mute test. Fix and
re-render rather than explaining away a map error.

## Known limitations

- TTS narration (Piper) unless a human voiceover is supplied; say so.
- No satellite flyover/3D tilt (licence + CPU rendering); parchment vector
  map is the deliberate style.
- Headless capture is slow; small territories can be partly covered by
  their icon — zoom first rather than shrinking below readability.
- Template carries Vikings-specific beats/data; adapt deliberately and
  delete stale elements.
