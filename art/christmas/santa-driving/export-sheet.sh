#!/bin/sh
# Re-export Santa's four saved cels directly to the banner asset.
set -eu
art_dir=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
exec "$art_dir/../reindeer-flight/export-sheet.sh" "$art_dir/santa-driving.pxo" \
  "$art_dir/../../../client/src/assets/christmas/santa-driving.png"
