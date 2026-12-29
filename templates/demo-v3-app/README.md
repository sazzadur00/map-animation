# Demo v3 app template (approved baseline reference)

Adapted from the approved Maginot Line demo v3 of 2026-12-29. This is a
topic-specific reference implementation, not a generic generator. Copy it to
the new project folder and adapt deliberately.

## Files

- `index.html` holds the MapLibre map, SVG overlays, cards, icons, karaoke
  captions, attribution and the deterministic `window.__setFrame(t)` timeline.
  Beats, coordinates, icons and timings inside are Maginot-specific.
- `style.json` is the light archival-atlas MapLibre style over a Protomaps
  PMTiles source. Point it at the new regional extract and fonts.
- `render.mjs` serves the folder locally and captures stills or full frames
  with headless Chrome. Set `CHROME_PATH` to a headless Chrome binary and
  `DURATION` to the video length in seconds when they differ from the v3
  defaults.

## What a new project must supply

- Node packages `maplibre-gl`, `pmtiles` and `puppeteer-core` in
  `node_modules`, or adjust the import paths in `index.html`.
- A regional PMTiles extract of OpenStreetMap data, fetched compliantly from
  Protomaps builds, with attribution kept visible in every frame.
- Local font glyphs for the style, dated border GeoJSON, river or route data
  and verified coordinates for the new story.
- Narration audio with word timings, retimed beats and a fresh element
  lifecycle table. Delete every stale Maginot element.

## Render order

1. Render stills first and inspect them as images.
2. Fix accuracy, label placement and lifecycle timing in stills.
3. Capture full frames at 30 fps. Expect several minutes on CPU.
4. Encode frames with narration and ambience in ffmpeg, then run the QA
   gate in the skill before delivery.
