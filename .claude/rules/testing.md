---
paths:
  - "**/*.{test,spec}.{ts,tsx}"
  - "**/e2e/**"
  - "**/*Tests/**/*.cs"
  - "**/*Tests.cs"
---

# Test rules

Tests are written after the code works, and only where they protect something that matters.
A few tests that catch real regressions beat broad coverage.

## What gets a test

- Logic with branches or math: string physics, audio synthesis, content transforms, i18n
  fallbacks, Markdown and `llms.txt` generation.
- Every public endpoint of the .NET service (status codes and response shape).
- Critical user flows end to end: navigation, language switch, copying the e-mail, CV
  download, the agent-facing files being served.
- Every bug fix: one regression test that fails on the old code.

## How a test is written

- It exercises the public interface (exported function, rendered page, HTTP endpoint) and
  asserts the outcome a caller or user observes.
- Expected values are independent literals: from the spec, a worked example or a known
  reference value.
- Fakes replace only system boundaries: time (`TimeProvider`, `vi.useFakeTimers`), network,
  randomness and browser APIs such as `AudioContext`.
- One behavior per test; the name states that behavior (`returns 404 for an unknown slug`).
- After writing a test, break the code it covers for a moment and confirm the test fails, then
  restore the code. This proves the test can catch a regression.

## Front end

- Vitest for pure logic. Playwright for user flows, selecting by role and accessible name
  (`getByRole`) and using web-first assertions that wait for the expected state.
- Every page gets an axe accessibility check in Playwright.

## .NET

- xUnit v3 + Shouldly. Endpoints are tested through `WebApplicationFactory`; domain logic
  with real branches gets unit tests.
- Test names follow `Method_Scenario_ExpectedResult`.
