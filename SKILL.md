---
name: map_animation
description: "Create accurate history and war map animation Shorts (map animation, animated war map, history Shorts, empire/battle map video) with step-by-step fly-to camera choreography synced to narration, highlight pulses, brief symbol/icon pops, element lifecycles and karaoke captions, using only open-licensed map data."
version: "v3 approved baseline 2026-12-29"
---

# Map Animation

## Baseline status and version rule

- Treat this skill as the **v3 approved baseline (2026-12-29)**, approved by the user after the Maginot Line demo (`maginot-demo-v3.mp4`, 18.4s, 1080x1920). The user judged it much better than v1/v2 and instructed that this method be saved first, before any v4 work.
- Build v4 and later experiments **beside** this baseline, never over it. Do not overwrite this skill, its templates or its rules with experimental techniques.
- Replace or revise this baseline only after the user watches the new version and approves it as better than v3. If v3 still looks better, keep v3 and keep developing.
- Learn principles from reference channels and tutorials. Do not clone any channel's look, layout, assets or wording. The v3 identity is our own light archival-atlas style with ink, red and blue accents and white-disc icons.
- Keep developing quality in small judged steps. Present each new version for user approval before it becomes the method.

## When to use this skill

- Use it when the user asks for a map animation, an animated history or war map, a battle or empire map Short, or a geography story told on a moving map.
- Use it for English-language vertical Shorts for a US audience, normally 20 seconds or less unless the user sets another length.
- Use the video-analysis skill first when the user supplies reference or tutorial videos to learn from. Frame sampling is not watching, so label motion and sound-sync claims as inference.

## Plan the story and beats first

- Pick one limited subject with a clear hook in the first 2 seconds, such as a question, a contradiction or a surprising outcome. Prefer a single-event timeline over a forced countdown list.
- Write narration of about 45 to 55 words for a 20 second Short, at roughly 165 to 185 words per minute. Every sentence should name a place, entity, date or number that can be shown on the map.
- Split the script into 8 to 11 beats of about 1.5 to 2.5 seconds. One subject per beat. If one breath names two places, split the beat or highlight them sequentially about 0.3 seconds apart.
- Write the beat sheet before rendering, using [templates/beat-sheet-template.md](templates/beat-sheet-template.md). Record narration text, camera start and end, highlight target, icon, label, fact card and the in and out time of every element.
- Show the plan to the user first when they ask for a plan, and start production only when they say so. Respect any standing instruction about approval order.

## Verify accuracy before any visuals

- Accuracy outranks beauty. A beautiful wrong map fails, because map errors destroy viewer trust and reach.
- Verify every fact, date, border, territory, label and coordinate against real sources such as Britannica, museum or university sources, primary texts and dated geographic datasets. Never draw borders from memory or let an image model invent geography.
- Use dated historical border data for the year shown, and state the data year honestly. Check what the snapshot includes, such as annexations, and crop or fade regions that would mislead. Never show modern borders as historical borders.
- Verify coordinates for every marker, city and endpoint, for example through OpenStreetMap Nominatim, and recheck label placement at final zoom.
- Draw uncertain routes, paths, pockets and shorelines dashed and label them approximate. Scope strong claims carefully, for example "the line held" only where and when that is true.
- State disputed troop numbers and similar figures as approximate or omit them. Never present a disputed figure as exact.
- Put a short source line on screen in the final beat and full sources and data credits in the description.
- Avoid anachronisms, including modern flags, labels, borders and city names in ancient scenes. Never use Nazi symbols. Show such entities with a neutral icon and label.

## Use only licence-safe map data

- Read [references/data-sources-and-licences.md](references/data-sources-and-licences.md) before fetching any basemap or border data.
- Prefer MapLibre GL JS with a Protomaps PMTiles extract of OpenStreetMap data, as in v3. OpenStreetMap data is ODbL, so keep the attribution visible in every frame and in the description.
- Use Natural Earth for coastline and physical geography where it fits. It is public domain, with credit still good practice.
- Use Cliopatria historical polities under CC BY 4.0 with credit, or historical-basemaps under GPL-3.0 with its credit and obligations understood. Reject non-commercial datasets such as CShapes CC BY-NC-SA for a monetized channel.
- Never use Mapbox or Esri satellite tiles, Google Maps screenshots, Telegram asset packs or unverified Freepik and stock map packs in monetized videos. Their licences or accuracy are not safe.
- Never bulk-scrape OpenStreetMap tile servers. Use a PMTiles extract or another compliant local data route.
- Draw icons as original simple vectors or use clearly open-licensed icons, and log the licence. Use OFL fonts and CC0 or self-synthesized sound.

## Build the v3 renderer

- Start from the approved reference implementation in [templates/demo-v3-app/](templates/demo-v3-app/), adapted from the Maginot demo. It is a topic-specific example to adapt, not a finished generic generator.
- Serve the app locally and render deterministically frame by frame. The page exposes `window.__setFrame(t)`, `window.__map` and `window.__loaded`, and `render.mjs` captures stills or full frames with headless Chrome.
- Install the packages the template expects, including `maplibre-gl`, `pmtiles` and `puppeteer-core`, and place local fonts and the PMTiles extract beside the app. Set `CHROME_PATH` and `DURATION` for `render.mjs` when they differ from the v3 defaults.
- Fetch a fresh PMTiles extract for the new region from Protomaps builds by range request, and record the region, zoom range, source and attribution in the project README.
- Keep overlays in screen space from projected coordinates so fills, arrows, markers and labels stay crisp at every zoom.
- Expect slow headless capture. The v3 render took roughly 6 to 12 minutes for 18.4 seconds on CPU, so render stills first, judge them, and only then capture full frames.

## Choreograph camera, highlight and text to narration

- Generate narration, then get word-level timings with faster-whisper and hand-correct names against the script. Build the beat table from word onsets, not from guesses.
- Start each camera fly-to or zoom about 0.3 to 0.5 seconds before the place name so arrival coincides with the spoken name. Land the fill pulse, marker and icon within about plus or minus 0.3 seconds of the name.
- Use easeInOutCubic for fly-to moves and easeOutCubic for push-ins. Never move the camera linearly. Regional fly-to takes about 1.2 seconds and one scale jump about 0.8 seconds.
- Keep something visibly changing at least every second, through camera drift, a pop, a fill, a label or a counter. Never hold a static frame for more than about 1.5 seconds.
- Make the named place visibly change colour or brightness. A label alone is not a highlight. Pulse the fill in about 0.6 seconds with a bright outline and soft glow.
- Show one fact card at a time for the key year, date or number of the beat. Keep on-screen words besides captions to about eight or fewer.
- Burn in karaoke captions with the current word highlighted, in chunks of two to five words, inside the Shorts safe zone and clear of the current marker and label.
- Keep critical text and markers within x 60 to 900 and y 180 to 1560 on a 1080x1920 canvas, clear of the Shorts button rail and interface areas.

## Give every element a short lifecycle

- Write an in and out time for every arrow, line, highlight, label, card and icon before rendering, using [references/element-lifecycle-template.md](references/element-lifecycle-template.md).
- Let each element enter, do its job and fade or clear. Return the map to a clean drifting state for about 0.3 to 0.5 seconds between beats.
- Never let a decorative line, arrow, badge or highlight persist from start to end. That persistence was the user's main complaint about v2.
- Keep only the basemap, changing captions and required attribution on screen throughout. A small date counter may persist only when the format truly needs it.
- Draw arrows and routes on, hold them no more than about 1 second after the point lands, then fade them out.

## Pop a symbol when an entity is named

- When narration names an entity, pop its symbol in the middle of its territory so viewers instantly know whose it is. This is the user's Viking example, applied in our own style.
- Size the icon at about 14 to 20 percent of frame width, with about 17 percent as the default. Zoom first if the territory is too small, rather than shrinking the icon below readability.
- Start the pop from about 0.1 seconds before to 0.15 seconds after the spoken name, with a spring scale from about 0.6 through a slight overshoot to 1.0, plus an expanding ring in the entity colour.
- Keep total icon life to about 0.8 to 1.1 seconds in the v3 baseline, and never beyond 1.5 seconds. The icon must be gone before the next entity is named.
- Show one hero icon at a time, with at most one territory label and the caption beside it. Never accumulate emblems across beats.
- Choose dignified original icons that fit the story, such as a shield, fort, tank, bridge, tree, wave or longship. Avoid meme inserts and copyrighted characters.

## Sound

- Keep narration front and centre, with any music bed ducked well under the voice.
- Cue at most one soft effect per beat, such as a pop on the icon, a whoosh on the fly-to or a low drum on the payoff. Use CC0 or self-synthesized sound only.
- Adapt [scripts/make_ambience.py](scripts/make_ambience.py) for synthesized wind, pops, whooshes and drums. Retime every cue to the new beat sheet and pass the output path and duration as arguments.
- State plainly when narration is text-to-speech rather than a human voiceover.

## Run the QA gate before delivery

- Probe the final file with ffprobe and confirm duration, 1080x1920 resolution, frame rate and an audible audio stream.
- Build and visually inspect a contact sheet, for example with [scripts/qa_check.sh](scripts/qa_check.sh). Read the sheet as an image and open individual frames where labels are small.
- Audit the element lifecycle table against the frames. Confirm each element appears and clears on schedule and nothing decorative persists across the whole video.
- Audit accuracy frame by frame. Check borders, dates, numbers, label positions, marker coordinates, approximate markings, source line and attribution.
- Check caption sync against narration, text readability, clipping and safe zones. Sweep for leftover labels, wrong flags or icons and template text.
- Judge the mute test. With sound off, a viewer should still follow place to place to event from camera, colour, markers, icons and text alone.
- Fix and re-render when any check fails. Do not deliver a known map error and explain it away.

## Deliver and record the judgement

- Deliver the MP4 and a preview contact sheet in the chat, with a short summary in the user's language, the topic, duration, what changed from the previous version, accuracy safeguards and honest limitations.
- Include the element in and out table or a link to the project README that holds it, so the user can judge the lifecycle claim.
- Ask whether the output is approved or what should change. Save a new method as the baseline only after explicit approval.
- Keep source, beat sheet, data provenance and render commands in the project folder so the video can be re-rendered and audited later.

## Known limitations of the v3 baseline

- There is no true satellite flyover or 3D tilt, because safe licences and CPU rendering rule them out for now. The parchment vector map is the deliberate approximation.
- Narration is text-to-speech, not a human voiceover.
- Headless MapLibre frame capture is slow, so iteration takes minutes. Judge stills before full renders.
- Some beat transitions may slightly overlap the tail of the previous element with the next caption. Tighten envelopes when that distracts.
- The template app still carries Maginot-specific beats, data files and timings. Adapt them deliberately for each story and delete stale elements.

## Future experiments, kept separate

- Read [references/v4-experiments.md](references/v4-experiments.md) for tutorial techniques queued for v4, such as trim-path border draw-on, soft-light textured fill, background desaturation and travelling route icons.
- Treat those ideas as experiments to judge against v3, not as baseline rules, until the user approves a version that uses them.
- Present a v4 plan before production when the user asks for that order, and start only when they say so.

## v4 approved — see v4/ folder

- v4 (Vikings demo) was approved on 2026-12-29 as better than v3 and lives
  in [v4/SKILL.md](v4/SKILL.md), beside this baseline, which stays intact.
- Prefer v4 for new work. Videos are not only Shorts: long-form YouTube
  (16:9) and other formats/platforms are in scope, with pacing and safe
  zones adapted per format; accuracy, licensing and lifecycle rules hold.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Use Remotion instead of the MapLibre capture route when spring text cards and component choreography matter more than a real map engine, and benchmark full-resolution render time first. Respect its licence terms for team size.
- Use OpenCV and Pillow over a pre-rendered Natural Earth and SRTM terrain raster when camera warps must render faster than headless MapLibre capture.
- Use ASS and libass karaoke captions in the final ffmpeg pass when captions are easier to time outside the renderer.
- Re-study fresh reference Shorts with the video-analysis skill when pacing or hooks feel stale, then fold only the principles into a judged experiment.
