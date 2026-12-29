# v4 techniques and Vikings lifecycle (proof record)

Source: demo-v4 README (Vikings, 18.2s, approved 2026-12-29).
Narration (45 words): "The Vikings didn't just raid. They redrew the map.
From Scandinavia, longships struck Lindisfarne in 793, then rowed up the
Seine to Paris in 845. Westward, Norse settlers reached Iceland around 874,
and Greenland around 985. In two centuries, raiders became settlers across
an ocean." Word timings: faster-whisper, hand-corrected; narration at 0.30s.

## Technique implementation notes

- Trim-path draw-on: SVG stroke-dashoffset with pathLength on region outline.
- Soft-light fill: mix-blend-mode soft-light + hatch texture over parchment.
- Desaturation: CSS saturate ~0.45–0.6 on basemap during highlight beats.
- Route reveal: dashed path mask/dashoffset synced to travelling icon
  positioned/rotated along path tangent.
- Leader-line chips: line draw-on + text pop, clears with beat.
- Envelopes: 0.7s fades default; cubic ease (easeInOutCubic) throughout.
- Polish: vignette overlay; drop-shadow glow on outlines/routes/icons.

## Element lifecycle (in -> out, seconds)

THE VIKINGS card 0.50-1.72 | longship pop Scandinavia 0.50-1.40
REDREW THE MAP card 1.78-2.95
Scandinavia draw-on+fill 2.50-4.45 | leader label 2.85-4.35 | desat 2.5-4.45
Route1 draw + travelling ship 3.70-6.20 | approx chip 4.00-5.70
Britain fill 4.90-6.20 | Lindisfarne marker 4.95-6.20 | label 5.00-6.15
793 card 5.15-6.25 | church icon pop 5.20-6.15
Route2 Seine draw + ship 6.30-9.05 | France fill 7.55-9.00 | Paris marker 7.70-9.00
PARIS label 7.75-8.95 | tower pop 7.85-8.80 | 845 card 8.15-9.15
Route3 draw + ship 9.50-12.05 | approx chip 10.00-11.60 | Iceland fill 10.55-12.00
Reykjavik marker 10.70-12.00 | ICELAND label 10.80-11.95 | house pop 10.85-11.80
c.874 card 11.20-12.30
Route4 draw + ship 12.00-14.05 | approx chip 12.40-13.90 | Greenland fill 12.55-14.00
Brattahlid marker 12.70-14.00 | GREENLAND label 12.80-13.95 | house pop 12.85-13.80
c.985 card 13.20-14.30
Payoff route redraws 14.55-16.50 | RAIDERS→SETTLERS 15.00-16.60
THEY REDREW THE MAP. 16.70-18.05 | sources line 17.00-18.20
Persistent only: basemap, vignette, changing captions, OSM attribution.

## Accuracy record

Lindisfarne 793; Paris 845 (Ragnar = saga tradition, omitted); Iceland
c.874; Greenland c.985. Scandinavia = region highlight (Natural Earth
Norway+Sweden+Denmark), no invented empire border; modern labels
suppressed. Routes dashed + "route approx." Coordinates (OSM Nominatim):
Lindisfarne 55.679,-1.794; Paris 48.853,2.348; Reykjavik 64.146,-21.942;
Qassiarsuk/Brattahlid 61.165,-45.607. Basemap Protomaps PMTiles extract of
OpenStreetMap (ODbL, attribution every frame), bbox -62,40,34,73 z7,
range-request extract (no tile scraping). Icons original vectors; ambience
self-synthesized. No Google/Mapbox/Esri/Telegram/Freepik assets.
