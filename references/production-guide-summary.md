# Production guide summary (v3 approved baseline, 2026-12-29)

Condensed from `~/workspace/research/map-animation-youtube/production-guide.md`,
`icon-pop-examples.md` and the demo-v3 README. The full research files stay in
the research folder. This summary is the working spec.

## Evidence base

- 26 reference videos reviewed first (12 Think Of Depth, 12 Map Studio Lab,
  2 user-supplied Shorts), then 8 Shorts re-studied at 4 fps with beat sheets,
  then 5 more Shorts for icon pops and element lifecycle.
- Measured pattern: first zoom starts immediately, highlight and caption land
  within about 0.25 to 0.5 seconds of the spoken name, beats run 1.5 to 2.5
  seconds, camera moves every 0.75 to 2 seconds, static holds stay under
  about 1.5 seconds.
- Frame sampling is not watching. Motion smoothness, easing and exact sound
  sync are inference, and reports must say so.

## Core beat pattern

```text
t-0.4s   camera begins fly or zoom toward the place about to be named
t=0      name spoken, caption chunk appears, arrival coincides with name
t=0..0.3 fill pulse and marker ring on the named place
t~0      hero icon pops mid-territory, about 17 percent of frame width
t+0.2    label or fact card pops
beat end icon out at 0.8 to 1.1s, label and arrow clear, clean drifting map
```

## Numbers that matter

- Canvas 1080x1920, 30 fps. Safe zone x 60 to 900, y 180 to 1560.
- Narration 165 to 185 wpm, about 45 to 55 words per 20 seconds.
- Zoom one scale jump about 0.8s. Regional fly-to about 1.2s.
  Intercontinental about 2.2s with pull-back first.
- Fill pulse about 0.6s, bright outline plus glow. One fact card at a time.
- Caption chunks of 2 to 5 words, current word highlighted, minimum display
  about 0.45s.
- Something visibly changes at least every second. No static hold over 1.5s.

## What references do that we never copy

- Editor UI screen recording in story videos.
- Meme inserts or cartoon leaders in serious war beats.
- Accuracy sloppiness: wrong flags, misplaced markers, leftover labels,
  hand-drawn undated borders, unlabelled disputed areas.
- Esri, Mapbox or Google satellite imagery without a monetized-video licence.
- Accumulating emblems and permanent badges. Elements must clear.

## v3 identity

- Light archival atlas, ink and red and blue accents, white-disc icons.
- MapLibre GL JS plus Protomaps PMTiles extract of OpenStreetMap data,
  attribution visible in every frame.
- Own style from principles. No channel look, layout or asset is cloned.
