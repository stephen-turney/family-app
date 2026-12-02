#!/bin/sh
set -eu
art_dir=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
exec "$art_dir/../reindeer-flight/export-sheet.sh" \
  "$art_dir/grazing-deer.pxo" "$art_dir/grazing-deer-sheet.png"
