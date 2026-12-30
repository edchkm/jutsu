#!/usr/bin/env bash
# Usage: open.sh [document name]
# Builds the dictionary from .jutsu/docs/*.md and opens it in the browser.
set -euo pipefail

name=${1:-}
here=$(cd "$(dirname "$0")" && pwd -P)
root=$(git rev-parse --show-toplevel 2>/dev/null || pwd -P)
docs="$root/.jutsu/docs"

mkdir -p "$docs"
[[ -f $root/.jutsu/.gitignore ]] || echo '*' > "$root/.jutsu/.gitignore"
[[ -z $name || -f $docs/$name.md ]] || { echo "no document called '$name' in $docs" >&2; exit 1; }
node "$here/build.js" "$root" "$name"

page="$docs/index.html"
echo "Dictionary: $page"
[[ -z ${JUTSU_NO_OPEN:-} ]] || exit 0
if command -v open >/dev/null; then open "$page"; else xdg-open "$page"; fi
