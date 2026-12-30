#!/usr/bin/env bash
# Usage: open.sh [document name]
# Builds one page from ~/.jutsu/docs/*.md, the documents of all projects, and opens it.
set -euo pipefail

name=${1:-}
here=$(cd "$(dirname "$0")" && pwd -P)
docs=${JUTSU_DOCS:-$HOME/.jutsu/docs}

mkdir -p "$docs"
[[ -z $name || -f $docs/$name.md ]] || { echo "no document called '$name' in $docs" >&2; exit 1; }
node "$here/build.js" "$docs" "$name"

page="$docs/index.html"
echo "Documents: $page"
[[ -z ${JUTSU_NO_OPEN:-} ]] || exit 0
if command -v open >/dev/null; then open "$page"; else xdg-open "$page"; fi
