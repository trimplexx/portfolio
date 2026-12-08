#!/usr/bin/env bash
# PostToolUse hook (Edit|Write): formats the edited file and reports what cannot be auto-fixed.
# Silent on success, so it costs no context; on remaining lint errors it exits 2 and the
# errors go back to Claude to fix right away. Skips quietly until the tools are installed.
set -uo pipefail

file=$(jq -r '.tool_input.file_path // empty')
[[ -f $file ]] || exit 0
cd "$CLAUDE_PROJECT_DIR" || exit 0

case $file in
  *.js | *.ts | *.jsx | *.tsx | *.mjs | *.cjs | *.json | *.jsonc | *.css | *.astro)
    [[ -x node_modules/.bin/biome ]] || exit 0
    out=$(node_modules/.bin/biome check --write --no-errors-on-unmatched --files-ignore-unknown=true "$file" 2>&1)
    ;;
  *.cs)
    command -v dotnet >/dev/null || exit 0
    out=$(dotnet csharpier format "$file" 2>&1)
    ;;
  *) exit 0 ;;
esac

if (($?)); then
  echo "$out" >&2
  exit 2
fi
