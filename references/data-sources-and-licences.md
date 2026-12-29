# Data sources and licences

Check the licence of every dataset and asset before it enters a monetized
video, and record source, licence, extraction steps and credit in the project
README. When in doubt, leave it out.

## Approved routes used or verified for v3

- **OpenStreetMap through Protomaps PMTiles.** MapLibre GL JS is BSD-3.
  OpenStreetMap data is ODbL. Keep "© OpenStreetMap contributors" visible in
  every frame and in the description. Fetch a regional PMTiles extract from
  Protomaps builds by range request. Never bulk-scrape OSM tile servers.
- **Natural Earth.** Public domain coastline, land and rivers. Credit is
  optional and still good practice. Modern coastline can differ from ancient
  shorelines, so label that approximation where it matters.
- **Cliopatria (Seshat Global History Databank).** Historical polities under
  CC BY 4.0, commercial use allowed with credit. Coarser geometry. Check the
  snapshot year carefully, because a year row can be post-event.
- **historical-basemaps (aourednik).** Dated world snapshots under GPL-3.0.
  Higher resolution, with credit and licence obligations understood. v3 used
  the 1938 western borders for 9 May 1940 because they were unchanged, and
  credited the source on screen.
- **SRTM or NASADEM elevation.** Public domain or NASA open data for hillshade
  terrain, with citation. Useful for the raster alternative renderer.
- **Fonts and sound.** OFL fonts only. CC0 or self-synthesized sound only,
  with a licence log. Icons drawn as original vectors or clearly open
  licensed.

## Rejected for monetized videos

- Mapbox and Esri satellite tiles without a suitable paid licence.
- Google Maps screenshots and satellite screenshot base maps from tutorials.
- Telegram outline PNG packs and other asset packs of unknown provenance.
  Unknown provenance means unknown accuracy and unknown licence.
- Freepik, Pexels or stock maps without per-asset licence verification.
- CShapes 2.0, which is CC BY-NC-SA and therefore non-commercial only.
- Coqui or XTTS voices with non-commercial restrictions. Piper voice rights
  vary by individual voice, so check each voice.
- Copyrighted music, meme audio, cartoon characters and channel assets.

## Historical data traps

- A snapshot named for a year may show the state after the event, such as
  post-invasion borders. Pick the snapshot that matches the opening frame
  and say which year the borders represent.
- Snapshots include annexations and overseas territories. Crop or fade
  regions outside the story frame that would mislead, and never label a
  modern extent as the historical one.
- Modern borders approximate historical borders only where they truly match.
  Name the differences you are avoiding, such as later coastal or border
  adjustments, in the project README.
- Reconstructed ancient borders are approximate. Draw them dashed and label
  them approximate, or show direction and presence without a fake polygon.
