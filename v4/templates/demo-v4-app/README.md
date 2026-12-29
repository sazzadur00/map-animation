# demo-v4 app template (Vikings proof)

Adapted copy of the approved Vikings demo app. Topic-specific example to
adapt, not a generic generator. Large data is NOT committed; fetch it:

- `north-atlantic-z7.pmtiles` — Protomaps PMTiles extract of OpenStreetMap
  (ODbL; keep attribution). Original: bbox -62,40,34,73, maxzoom 7,
  range-request extract from a build.protomaps.com daily build. Never bulk-
  scrape OSM tile servers. Rename/adjust `style.json` source to your extract.
- `regions.json` — region polygons from Natural Earth admin-0 (public
  domain), simplified; regenerate for your story's regions.
- `fonts/` — MapLibre glyph PBFs (e.g. Noto Sans) from an open font stack.
- `node_modules/` — install `maplibre-gl`, `pmtiles`, `puppeteer-core`.
- Narration/ambience audio — generate per story (Piper TTS + the ambience
  script in `../../scripts/`); word timings via faster-whisper, hand-corrected.

Render (judge stills first; full capture takes minutes on CPU):

    node render.mjs stills
    node render.mjs frames
    # then ffmpeg: frames + narration + ambience -> mp4

`render.mjs` hardcodes a Chrome path and 1080x1920 viewport from the proof;
adjust for your machine and format (1920x1080 for long-form 16:9, and
reframe camera targets/safe zones in index.html).
