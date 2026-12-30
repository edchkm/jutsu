#!/usr/bin/env bash
# Links every skill into ~/.claude/skills, as /j or /j-<folder name>. Safe to run again.
set -euo pipefail
cd "$(dirname "$0")/skills"
target="$HOME/.claude/skills"
mkdir -p "$target"

# Remove links to skills that were renamed or deleted here.
for link in "$target"/*; do
  if [[ -L $link && ! -e $link && $(readlink "$link") == "$PWD"/* ]]; then
    rm "$link"
    echo "removed old /$(basename "$link")"
  fi
done

for skill in */; do
  folder=${skill%/}
  skill=j-$folder
  [[ $folder == j ]] && skill=j
  if [[ -e $target/$skill && ! -L $target/$skill ]]; then
    echo "skipped $skill: $target/$skill already exists and is not a link" >&2
    continue
  fi
  ln -sfn "$PWD/$folder" "$target/$skill"
  echo "linked /$skill"
done

# /j-test-web-report has its own copy of Playwright, so projects do not need one.
cd test-web-report
npm ci --no-fund --no-audit
./node_modules/.bin/playwright install --only-shell chromium
