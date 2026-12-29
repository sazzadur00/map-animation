# map-animation skill

Approved baseline: **v3 (2026-12-29)** — Maginot Line demo method.

A reusable Muse custom skill for producing English-language history/war
map-animation Shorts (1080×1920): narration-synced camera fly-to, brief
symbol/icon pops, highlight pulses, karaoke captions, and a strict element
lifecycle (nothing lingers across the whole video), with source-verified
historical/geographic accuracy.

## Contents

- `SKILL.md` — the skill itself (workflow, rules, QA checklist)
- `skill.yaml` — skill metadata
- `references/` — production guide summary, element-lifecycle template,
  data sources & licences, v4 experiment ideas (not part of the baseline)
- `templates/` — beat-sheet template and the demo-v3 app template
- `scripts/` — ambience generator and QA check (ffprobe + contact sheet)

## Restore / install

Copy this folder to `~/workspace/custom-skills/map-animation/` in a Muse
workspace. The skill is then discoverable by searching "map animation".
Large map data is intentionally not included; `templates/demo-v3-app/README.md`
explains where to fetch it (open data only: Protomaps/OpenStreetMap ODbL with
attribution, Natural Earth public domain).

## Baseline rule

v4 experiments must not overwrite this baseline. Only replace it after the
new version is judged better and explicitly approved; otherwise keep v3.

## Notes

- No secrets, credentials, or large binaries are included.
- A private GitHub repository is recommended unless you decide to publish.
