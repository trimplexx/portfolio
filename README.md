# lkrawczyk.pl

Source code of my portfolio site, [lkrawczyk.pl](https://lkrawczyk.pl): a static site in Polish
and English with an intro you can play like a guitar.

## Stack

| Area | Technology |
| --- | --- |
| Site | Astro 7 (static output), TypeScript 6, Tailwind CSS 4 |
| Content | Astro content collections validated with Zod |
| Intro | Canvas string physics and Karplus-Strong synthesis with the Web Audio API |
| Quality | Vitest, Biome, Lefthook, Conventional Commits |
| Toolchain | mise (Node.js, pnpm), pnpm workspace |

## Structure

```text
apps/web/            the site: pages, components, styles, string physics and audio
packages/content/    everything the site says: projects, jobs, about text, profile
```

## Development

```bash
mise install    # Node.js and pnpm in the pinned versions
pnpm install    # dependencies and git hooks
pnpm dev        # dev server at http://localhost:4321
pnpm build      # type check and static build
pnpm test       # unit tests
pnpm check      # format and lint
```

## License

Code: [MIT](LICENSE). Written content, photos and CV files: all rights reserved.
