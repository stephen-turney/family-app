#!/bin/sh
# Export the saved Pixelorama timeline at its original pixel size.
set -eu
art_dir=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
editor=${PIXELORAMA:-pixelorama}
if ! command -v "$editor" >/dev/null 2>&1 && [ -z "${PIXELORAMA:-}" ]; then
  for app in "/Applications/Pixelorama.app" "$HOME/Applications/Pixelorama.app" "/Volumes/Pixelorama/Pixelorama.app"; do
    if [ -x "$app/Contents/MacOS/Pixelorama" ]; then
      editor="$app/Contents/MacOS/Pixelorama"
      break
    fi
  done
fi
if ! command -v "$editor" >/dev/null 2>&1; then
  echo "Set PIXELORAMA to the Pixelorama executable." >&2
  exit 1
fi

project=${1:-"$art_dir/reindeer-flight.pxo"}
destination=${2:-"$art_dir/reindeer-flight-sheet.png"}
test -f "$project"

# A fresh destination avoids overwrite dialogs and keeps the previous sheet
# intact if an export fails.
temp_dir=$(mktemp -d "$art_dir/.sheet-XXXXXX")
trap 'rm -rf "$temp_dir"' EXIT
"$editor" --headless --quit -- "$project" \
  --export --spritesheet --scale 1 --direction forward --output "$temp_dir/sheet.png"
test -s "$temp_dir/sheet.png"
mv "$temp_dir/sheet.png" "$destination"
