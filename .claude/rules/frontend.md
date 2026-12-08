---
paths:
  - "apps/**/*.{astro,ts,tsx,js,mjs,css,md,mdx}"
  - "packages/**/*.{astro,ts,tsx,js,mjs,css,md,mdx}"
---

# Front-end rules (Astro, React, Tailwind)

## Astro

- Pages and components are `.astro` and ship zero JavaScript by default. A React island is
  for a piece that needs client state, hydrated as late as possible: `client:visible` or
  `client:idle`, `client:load` only for above-the-fold interaction.
- Local images go through `astro:assets` (`<Image>`, `<Picture>`) with explicit dimensions,
  which gives AVIF/WebP and prevents layout shift.
- Content lives in content collections with a Zod schema; pages read typed entries.
- Routing and translations use Astro's built-in i18n. Every user-facing string exists in PL
  and EN.
- Platform features come first: `<dialog>`, `<details>`, View Transitions, CSS scroll-driven
  animations, `Intl` for dates and lists.

## TypeScript

- `strict` everywhere. External data (content, JSON, URL params) is validated with Zod at the
  boundary, so the rest of the code works with precise types.
- States are discriminated unions; config objects use `satisfies` to keep literal types.
- TypeScript and React modules use named exports, one component per file, file name equal to
  the component name.

## React islands

- The React Compiler memoizes; components are plain functions with plain values.
- Island props are small and serializable, since they cross the server/client boundary.
- Values that follow from props or state are computed during render.

## Styling (Tailwind 4)

- Design tokens (colors, fonts, spacing) are defined once with `@theme` in the global CSS and
  used by name everywhere.
- Mobile first. Logical properties, `clamp()` for fluid type, container queries for
  components that live in different widths.

## Motion, canvas and audio

- Animations use `transform` and `opacity`, and every one has a `prefers-reduced-motion`
  variant that keeps the content fully usable.
- Physics and audio math are pure functions (state in, state out); the component wires them
  to `requestAnimationFrame` and the DOM.
- Animation loops pause when off screen (`IntersectionObserver`) or when the tab is hidden.
- The `AudioContext` is created on the first user gesture; sound starts muted.

## Accessibility and performance

- Semantic HTML first, ARIA where no native element fits. Every interactive element works with
  the keyboard and shows `:focus-visible` in the accent color.
- Text contrast meets WCAG 2.2 AA on both dark and light sections.
- Budgets: Lighthouse 95+ in every category; home page JavaScript under 50 KB.
- Fonts are self-hosted, subsetted variable WOFF2 with `font-display: swap`.
