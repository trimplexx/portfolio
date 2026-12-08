# Claude Code configuration

This project is built with [Claude Code](https://code.claude.com) as a pair programmer. The
agent proposes and edits code; the maintainer reviews every change and makes every commit.
This folder holds the shared configuration that makes that work reliably and cheaply.

## Layout

| Path | Loaded | Purpose |
|---|---|---|
| [`../CLAUDE.md`](../CLAUDE.md) | every session | Workflow, commands, conventions, decided stack. |
| [`rules/frontend.md`](rules/frontend.md) | when touching `apps/` or `packages/` | Astro, TypeScript, React, Tailwind, motion, accessibility, performance. |
| [`rules/dotnet.md`](rules/dotnet.md) | when touching C# or MSBuild files | Time handling, modeling, collections, async, ASP.NET Core. |
| [`rules/testing.md`](rules/testing.md) | when touching test files | What gets a test and how it is written. |
| [`hooks/guard-git.sh`](hooks/guard-git.sh) | before every shell command | Blocks commands that write git history or publish to GitHub. |
| [`hooks/format.sh`](hooks/format.sh) | after every file edit | Runs Biome or CSharpier on the edited file. |
| [`settings.json`](settings.json) | always | Permissions and hook registration. |
| [`../.mcp.json`](../.mcp.json) | on demand | Official Astro docs server, for version-accurate answers. |

## Where an instruction belongs

Each kind of instruction goes to the cheapest place that still enforces it reliably:

1. **Tools** (Biome, .NET analyzers, `.editorconfig`, hooks): enforced every time, zero context
   cost. Anything a tool can check is configured there, not written as prose.
2. **`CLAUDE.md`**: facts needed in every session. Kept short, because it is paid for on every
   request.
3. **Path-scoped rules**: conventions for one kind of file. They load only when the agent reads
   or edits a matching file, so front-end guidance costs nothing during .NET work.
4. **Skills**: multi-step procedures. Only the one-line description is in context until the
   skill is used.
5. **MCP documentation servers**: version-specific API details, fetched when needed instead of
   relying on training data.

## Guardrails

The maintainer makes every git write. Two layers enforce this:

1. **`deny` permission rules** in `settings.json` reject `git commit`, `git push`, branch
   creation, `gh pr` and `gh repo` by command prefix, and block reading or editing `.env*`.
2. **`guard-git.sh`** inspects the whole command line, so it also catches global options
   (`git -C dir commit`), chained commands (`cd x && git push`), subshells, and every other
   command that creates commits or moves refs (`merge`, `rebase`, `pull`, `tag`, ...). It errs
   on the side of blocking: a command that only mentions `git push` inside a string is denied
   too.

## Context budget

- Generated and dependency folders (`node_modules`, `dist`, `bin`, `obj`, reports) and the
  lockfile are excluded from reading in `settings.json`.
- Hooks print nothing on success. `format.sh` speaks only when lint errors remain, so the agent
  fixes them in the same step instead of in a later review round.
- Third-party skills are added only after a review: they must match the stack versions and
  leave git and installation steps to the maintainer.

## Personal settings

Files for one person's setup are gitignored:

- `.claude/settings.local.json`: extra permissions, such as commands allowed without a prompt.
- `CLAUDE.local.md`: private instructions, such as the language to answer in.
