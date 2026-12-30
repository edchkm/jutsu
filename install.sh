#!/usr/bin/env bash
# Links every skill into ~/.claude/skills, where the folder name becomes the command.
# Safe to run again. Never touches skills that come from somewhere else.
set -euo pipefail
cd "$(dirname "$0")/skills"
target="$HOME/.claude/skills"
mkdir -p "$target"

# Start clean, so renamed or deleted skills do not stay behind.
for link in "$target"/*; do
  if [[ -L $link && $(readlink "$link") == "$PWD"/* ]]; then rm "$link"; fi
done

for skill in */; do
  skill=${skill%/}
  if [[ -e $target/$skill || -L $target/$skill ]]; then
    echo "skipped /$skill: $target/$skill already exists and is not from jutsu" >&2
    continue
  fi
  ln -s "$PWD/$skill" "$target/$skill"
  echo "linked /$skill"
done

# These have their own packages, so projects do not need them.
for skill in docs test-web-report; do
  npm ci --no-fund --no-audit --prefix "$skill"
done
./test-web-report/node_modules/.bin/playwright install --only-shell chromium
