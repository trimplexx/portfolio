# Portfolio: lkrawczyk.pl

Personal portfolio site. The site is a project in itself: an interactive guitar-string intro,
content that AI agents can read (`llms.txt`, Markdown versions of pages, JSON Resume), and
later an optional .NET MCP server.

## Current state

`apps/web` renders the static home page at `/pl/` and `/en/` (`/` redirects to `/pl/`) and a
project page at `/[lang]/projects/[slug]/` for every project with body text, plus a bilingual
`404.html`. The hero plays a C# chord on canvas strings (`src/lib/strings/`: pure physics and
audio with Vitest tests, wired in `GuitarStrings.astro`).
Document and scaffold only what exists or what the current task asks for.

## Workflow

- The maintainer decides. For anything non-trivial (new dependency, folder structure, public
  names, design, architecture), present options with trade-offs and a recommendation, then
  wait for a choice.
- **The maintainer makes every git write** (commit, push, branch, tag, PR) after review;
  `.claude/hooks/guard-git.sh` enforces this. Finish work by leaving the changes in the working
  tree and proposing a Conventional Commits message.
- Everything written to the repo (code, comments, docs, commit messages) is in English.
- Confirm versions and APIs in official docs before using them: the `astro-docs` MCP server
  for Astro, Microsoft Learn for .NET, each library's own docs otherwise. Pin exact versions.
- Dependencies must be free for commercial use under an open-source license; check the license
  before adding one.
- Features run without paid API tokens. Environments: `local` and `prod`.

## Commands

```bash
mise install            # toolchain: Node, pnpm, .NET (versions in mise.toml)
pnpm install            # dependencies and Lefthook git hooks ("prepare")
dotnet tool restore     # CSharpier
pnpm dev                # Astro dev server (apps/web)
pnpm build              # astro check (types) + static build
pnpm test               # Vitest (apps/web)
pnpm check              # Biome: format + lint + organize imports, with fixes
pnpm lint               # Biome lint only
pnpm format             # Biome + CSharpier formatting
docker compose up --build   # production image (Caddy, apps/web/Caddyfile) at 127.0.0.1:8080
```

## Conventions

- Tool versions live in places that must agree: `mise.toml`, `global.json` (.NET SDK),
  `packageManager` and `engines` in `package.json`, and the base images in `Dockerfile` (CI
  checks Node and pnpm).
- Formatting belongs to tools: Biome for JS/TS/JSON/CSS/Astro, CSharpier for C#. A hook
  formats every file you edit and reports lint errors that remain.
- Code and config files carry no comments: names, types and small functions explain the
  intent. A justified lint exception goes to the tool's config (`overrides` in `biome.json`).
- A rule that a linter, analyzer or hook can check is configured there rather than written
  down here.
- C#: style and naming come from `.editorconfig`; `Directory.Build.props` turns warnings into
  errors. NuGet versions live in `Directory.Packages.props` (Central Package Management).
- Commits follow Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:` ...); a Lefthook
  `commit-msg` hook checks the first line.
- Detailed rules for front end, .NET and tests load from `.claude/rules/` when you touch
  matching files.

## Site content

- `packages/content/`: everything about the maintainer: `about/{pl,en}.md`, `jobs.json`,
  `profile.json` (name, e-mail, profiles) and one folder per project.
- A project is `projects/<slug>/{pl,en}.md` plus `screenshots/*.webp`. The frontmatter
  (schema in `content.config.ts`) feeds the home page and the facts on the project page; the
  body follows the same outline in every project: `## Co robi` / `## What it does`, then
  `## Jak jest zbudowany` / `## How it is built`.
- `apps/web/src/content.config.ts`: collection schemas; `src/lib/content.ts`: typed access to
  the content.
- `apps/web/src/i18n/ui.ts`: short UI labels only (navigation, headings, buttons, ARIA).

All content comes from the maintainer; ask when something is missing. Modest tone, each fact
stated once, at most two sentences per element.

## Decided stack

pnpm workspace (`apps/*`, `packages/*`). Front end: Astro 7 (static), TypeScript strict,
React 19 islands with React Compiler, Tailwind CSS 4, content collections (Zod + MDX), i18n
PL/EN. Back end (v0.2): .NET 11 service with an MCP server. Production: a home server behind
Cloudflare Tunnel runs the image from GHCR (`ghcr.io/trimplexx/portfolio-web`). CI
(`.github/workflows/ci.yml`) builds and attests the image on every push to `main`.

TypeScript is 6.x, because `@astrojs/check` supports TypeScript up to 6. Still open, so ask
before assuming: GSAP vs Motion.

## Definition of done

Lint passes, tests required by `.claude/rules/testing.md` exist and pass, and the summary says
what changed and why, ending with a proposed commit message.
