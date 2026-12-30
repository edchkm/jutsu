#!/usr/bin/env bash
# Links every skill into ~/.claude/skills. Safe to run again.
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
  skill=${skill%/}
  if [[ -e $target/$skill && ! -L $target/$skill ]]; then
    echo "skipped $skill: $target/$skill already exists and is not a link" >&2
    continue
  fi
  ln -sfn "$PWD/$skill" "$target/$skill"
  echo "linked /$skill"
done

# /j-test has its own copy of Playwright, so projects do not need one.
cd j-test
npm ci --no-fund --no-audit
./node_modules/.bin/playwright install --only-shell chromium
