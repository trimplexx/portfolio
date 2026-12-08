#!/usr/bin/env bash
# PreToolUse hook (Bash): blocks every command that writes git history or talks to
# GitHub on the maintainer's behalf. The maintainer commits, pushes and opens PRs himself.
# Second layer behind the `deny` rules in settings.json, which match only command prefixes.
set -euo pipefail

cmd=$(jq -r '.tool_input.command // empty')

# Start of a command word: line start or a shell separator, quote, paren, $( or backtick.
start='(^|[;&|({`"'"'"'[:space:]])'
end='([;&|)`"'"'"'[:space:]]|$)'
# `git` plus any global options (-C dir, -c k=v, --no-pager, ...) before the subcommand.
git="${start}git([[:space:]]+-{1,2}[^[:space:]]+([[:space:]]+[^-[:space:]][^[:space:]]*)?)*[[:space:]]+"

patterns=(
  # Anything that creates commits, moves refs or publishes them.
  "${git}(commit|commit-tree|push|pull|merge|rebase|cherry-pick|revert|am|tag|branch|update-ref)${end}"
  # Branch creation through checkout / switch.
  "${git}checkout[[:space:]](.*[[:space:]])?-[bB]${end}"
  "${git}switch[[:space:]](.*[[:space:]])?(-[cC]|--create|--force-create)${end}"
  # GitHub CLI: pull requests, repositories, releases.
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
