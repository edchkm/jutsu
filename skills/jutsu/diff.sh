#!/usr/bin/env bash
# Shows or commits what a task changed, without the edits that were there before it started.
# Usage: diff.sh start <name> | show <name> | commit <name> "<title>"
set -euo pipefail

FULL_DIFF_MAX_LINES=60

action=${1:-}
name=${2:-}
if [[ ! $action =~ ^(start|show|commit)$ || ! $name =~ ^[a-z0-9][a-z0-9-]*$ ]]; then
  echo "usage: diff.sh start|show|commit <kebab-case-name> [title]" >&2
  exit 2
fi

root=$(git rev-parse --show-toplevel 2>/dev/null) || { echo "not a git repo: no diff available"; exit 0; }
cd "$root"
base_file=".jutsu/$name.base"

# Saves the working tree, new files included, as a git tree. Uses a temporary index so the
# user's staged changes stay as they are.
snapshot() {
  local dir tree
  dir=$(mktemp -d)
  cp "$(git rev-parse --git-path index)" "$dir/index" 2>/dev/null || true
  GIT_INDEX_FILE="$dir/index" git add -A . 2>/dev/null
  tree=$(GIT_INDEX_FILE="$dir/index" git write-tree)
  rm -rf "$dir"
  echo "$tree"
}

if [[ $action == start ]]; then
  if [[ -f $base_file ]]; then
    echo "'$name' is already used: pick another name for a new task" >&2
    exit 1
  fi
  mkdir -p .jutsu
  [[ -f .jutsu/.gitignore ]] || echo '*' > .jutsu/.gitignore
  base=$(snapshot)
  echo "$base" > "$base_file"
  echo "started: $name"
  exit 0
fi

[[ -f $base_file ]] || { echo "no start point for '$name'" >&2; exit 1; }
base=$(cat "$base_file")
now=$(snapshot)

# Commits through a temporary index, then updates the real one, so anything the user had
# staged stays staged and out of this commit.
if [[ $action == commit ]]; then
  title=${3:-}
  [[ -n $title && $title != *$'\n'* ]] || { echo "commit needs a one-line title" >&2; exit 2; }
  [[ $base != "$now" ]] || { echo "nothing to commit" >&2; exit 1; }
  tmp=$(mktemp -d)
  trap 'rm -rf "$tmp"' EXIT
  git diff --binary --full-index --no-color --no-ext-diff --no-textconv --no-renames \
    --src-prefix=a/ --dst-prefix=b/ "$base" "$now" > "$tmp/patch"
  if git rev-parse -q --verify HEAD >/dev/null; then
    GIT_INDEX_FILE="$tmp/index" git read-tree HEAD
  fi
  if ! git apply --cached --check "$tmp/patch" 2>/dev/null ||
     ! GIT_INDEX_FILE="$tmp/index" git apply --cached "$tmp/patch" 2>/dev/null; then
    echo "not committed: these changes overlap with edits the user already had" >&2
    exit 1
  fi
  GIT_INDEX_FILE="$tmp/index" git commit -q -m "$title"
  git apply --cached "$tmp/patch"
  git --no-pager log -1 --format='committed: %h %s'
  exit 0
fi

git --no-pager diff --stat "$base" "$now"
echo
if (( $(git --no-pager diff "$base" "$now" | wc -l) <= FULL_DIFF_MAX_LINES )); then
  git --no-pager diff --no-color --no-ext-diff "$base" "$now"
fi
echo "Full diff: git diff ${base:0:12} ${now:0:12}"
