#!/usr/bin/env bash
# Usage: run.sh <name> <url> [playwright options]   run .jutsu/tests/<name>/*.spec.js
#        run.sh <name> report                       rebuild the page after editing notes.json
set -euo pipefail

name=${1:-}
url=${2:-}
if [[ ! $name =~ ^[a-z0-9][a-z0-9-]*$ || -z $url ]]; then
  echo "usage: run.sh <kebab-case-name> <url>|report [playwright options]" >&2
  exit 2
fi
shift 2

here=$(cd "$(dirname "$0")" && pwd -P)
root=$(git rev-parse --show-toplevel 2>/dev/null || pwd -P)
dir="$root/.jutsu/tests/$name"
[[ -d $dir ]] || { echo "no tests in $dir" >&2; exit 1; }

if [[ $url == report ]]; then
  exec node "$here/report.js" "$dir"
fi

[[ -f $root/.jutsu/.gitignore ]] || echo '*' > "$root/.jutsu/.gitignore"
mkdir -p "$root/.jutsu/tests/node_modules"
ln -sfn "$here/lib" "$root/.jutsu/tests/node_modules/j-test"

cd "$here"
J_TEST_DIR=$dir J_TEST_URL=$url exec ./node_modules/.bin/playwright test --config playwright.config.js "$@"
