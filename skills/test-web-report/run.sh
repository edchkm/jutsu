#!/usr/bin/env bash
# Usage: run.sh <name> <url> [--show=...] [--detailed-request] [playwright options]
#          run .jutsu/tests/<name>/*.spec.js
#        run.sh <name> report [--show=...]
#          rebuild the report, no new run
# --show adds to the screenshots and videos: keys, network, or keys,network. The address bar is
# always there. --show=none takes the extras away again.
# --detailed-request saves headers and bodies of requests in the logs, with secrets hidden.
set -euo pipefail

name=${1:-}
url=${2:-}
if [[ ! $name =~ ^[a-z0-9][a-z0-9-]*$ || -z $url ]]; then
  echo "usage: run.sh <kebab-case-name> <url>|report [playwright options]" >&2
  exit 2
fi
shift 2
playwright_options=()
for option in "$@"; do
  case $option in
    --show=none | --show=keys | --show=network | --show=keys,network | --show=network,keys)
      export J_TEST_SHOW=${option#--show=} ;;
    --show*) echo "--show takes none, keys, network or keys,network" >&2; exit 2 ;;
    --detailed-request) export J_TEST_DETAILED=1 ;;
    *) playwright_options+=("$option") ;;
  esac
done

here=$(cd "$(dirname "$0")" && pwd -P)
root=$(git rev-parse --show-toplevel 2>/dev/null || pwd -P)
dir="$root/.jutsu/tests/$name"
[[ -d $dir ]] || { echo "no tests in $dir" >&2; exit 1; }

if [[ $url == report ]]; then
  [[ -z ${J_TEST_DETAILED:-} ]] || { echo "--detailed-request needs a new run: give the url instead of report" >&2; exit 2; }
  exec node "$here/report.js" "$dir"
fi

[[ -f $root/.jutsu/.gitignore ]] || echo '*' > "$root/.jutsu/.gitignore"
mkdir -p "$root/.jutsu/tests/node_modules"
ln -sfn "$here/lib" "$root/.jutsu/tests/node_modules/j-test"

cd "$here"
playwright="$here/../../node_modules/.bin/playwright"
[[ -x $playwright ]] || { echo "jutsu's packages are missing: run npm ci in $(cd ../.. && pwd)" >&2; exit 1; }
# Downloads the browser the first time. Does nothing when it is already there.
"$playwright" install --only-shell chromium >&2
J_TEST_DIR=$dir J_TEST_URL=$url exec "$playwright" test --config playwright.config.js ${playwright_options[@]+"${playwright_options[@]}"}
