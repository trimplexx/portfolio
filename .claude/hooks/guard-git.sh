#!/usr/bin/env bash
set -euo pipefail

cmd=$(jq -r '.tool_input.command // empty')

start='(^|[;&|({`"'"'"'[:space:]])'
end='([;&|)`"'"'"'[:space:]]|$)'
git="${start}git([[:space:]]+-{1,2}[^[:space:]]+([[:space:]]+[^-[:space:]][^[:space:]]*)?)*[[:space:]]+"

patterns=(
  "${git}(commit|commit-tree|push|pull|merge|rebase|cherry-pick|revert|am|tag|branch|update-ref)${end}"
  "${git}checkout[[:space:]](.*[[:space:]])?-[bB]${end}"
  "${git}switch[[:space:]](.*[[:space:]])?(-[cC]|--create|--force-create)${end}"
  "${start}gh[[:space:]]+(pr|repo|release)${end}"
)

for p in "${patterns[@]}"; do
  if grep -qE -- "$p" <<<"$cmd"; then
    jq -n --arg cmd "$cmd" '{
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        permissionDecision: "deny",
        permissionDecisionReason: ("Blocked by .claude/hooks/guard-git.sh: git writes and GitHub publishing belong to the maintainer. Leave the working tree ready for review and propose a Conventional Commits message. Command: " + $cmd)
      }
    }'
    exit 0
  fi
done
