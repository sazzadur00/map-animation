#!/usr/bin/env bash
# QA helper for a rendered map-animation Short.
# Usage: qa_check.sh VIDEO.mp4 [contact-sheet.jpg]
# Prints ffprobe facts and builds a 2 fps contact sheet for visual inspection.
set -euo pipefail
VIDEO="${1:?usage: qa_check.sh VIDEO.mp4 [contact-sheet.jpg]}"
SHEET="${2:-contact-sheet.jpg}"
ffprobe -v error -show_entries format=duration,size \
  -show_entries stream=codec_type,codec_name,width,height,r_frame_rate \
  -of default=noprint_wrappers=1 "$VIDEO"
ffmpeg -v error -y -i "$VIDEO" -vf "fps=2,scale=270:480,tile=6x8:padding=4:margin=4" \
  -frames:v 1 "$SHEET"
echo "Contact sheet: $SHEET"
echo "Now inspect it visually: label placement, safe zones, caption sync,"
echo "and confirm no arrow, line, icon or card persists across the whole video."
