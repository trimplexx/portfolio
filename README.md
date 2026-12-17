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

## Deployment

The site ships as a container image: the static build served by Caddy on port 8080. Every push
to `main` that passes CI publishes `ghcr.io/trimplexx/portfolio-web` with the tags `main` and
`sha-<commit>`, an SBOM, build provenance and a signed attestation.

```bash
docker compose up --build    # build the image and serve it at http://127.0.0.1:8080
```

`/version.json` shows the commit the running image was built from.

## License

Code: [MIT](LICENSE). Written content, photos and CV files: all rights reserved.
