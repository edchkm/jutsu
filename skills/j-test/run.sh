#!/usr/bin/env bash
# Usage: run.sh <name> <url> [--show=...] [playwright options]   run .jutsu/tests/<name>/*.spec.js
#        run.sh <name> report [--show=...]                       rebuild the report, no new run
# --show adds to the screenshots and videos: keys, network, or keys,network. The address bar is
# always there. --show=none takes the extras away again.
set -euo pipefail

name=${1:-}
url=${2:-}
if [[ ! $name =~ ^[a-z0-9][a-z0-9-]*$ || -z $url ]]; then
  echo "usage: run.sh <kebab-case-name> <url>|report [playwright options]" >&2
  exit 2
fi
shift 2
if [[ ${1:-} == --show=* ]]; then
  show=${1#--show=}
  [[ $show =~ ^(none|keys|network|keys,network|network,keys)$ ]] || { echo "--show takes none, keys, network or keys,network" >&2; exit 2; }
  export J_TEST_SHOW=$show
  shift
fi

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
