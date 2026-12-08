---
paths:
  - "**/*.{cs,csproj,props,targets,slnx}"
---

# .NET rules (.NET 11, C# 15)

`.editorconfig` and the analyzers enforce layout, naming and most style. This file covers what
they cannot.

## Time

- Timestamps are UTC: `DateTimeOffset` in code, UTC ISO 8601 when stored or serialized.
  Conversion to `Europe/Warsaw` happens at the edge, for display.
- The current time comes from an injected `TimeProvider` (`TimeProvider.System` in
  production, `FakeTimeProvider` in tests), which keeps time-dependent code testable.
- `DateOnly` for calendar dates, `TimeSpan` for durations; delays and timeouts take the
  `TimeProvider` too (`Task.Delay(span, timeProvider, ct)`).

## Types and modeling

- Classes are `sealed` unless designed for inheritance. DTOs and value objects are `record`s
  with `required` + `init` members.
- A value that is one of several shapes is a C# 15 `union` or a `closed` hierarchy, handled
  by an exhaustive `switch` expression, so adding a case shows every place to update.
- Expected outcomes (not found, invalid input) are return values; exceptions signal bugs and
  infrastructure failures.
- Identifiers and constrained values get small `readonly record struct` types that validate
  in their factory.
- Modern syntax where it reads better: `field`-backed properties, extension members,
  null-conditional assignment, collection expressions with `with(...)` arguments.

## Collections

- Membership checks use `HashSet<T>`; lookups built once at startup use `FrozenSet<T>` and
  `FrozenDictionary<TKey, TValue>`.
- Public signatures return `IReadOnlyList<T>` or `IReadOnlyCollection<T>`; sequences are
  materialized once.
- String comparisons and keyed collections state their comparer: `StringComparer.Ordinal`,
  or `OrdinalIgnoreCase` for identifiers; culture-aware comparison for text shown to people.

## Async

- Async flows end to end with `await`, and every async call receives and honors a
  `CancellationToken`.
- `Task` is the default return type; `ValueTask` where a benchmark justifies it.

## ASP.NET Core

- Minimal APIs organized by feature (vertical slices): endpoint, request, response and logic
  in one folder, calling services directly.
- Endpoints return `TypedResults` with explicit result unions (`Results<Ok<T>, NotFound>`), so
  OpenAPI and tests see every outcome. Errors are `ProblemDetails`.
- Input is validated at the boundary with the built-in minimal API validation.
- Configuration uses the options pattern with validation and `ValidateOnStart()`, so a bad
  config fails at startup. Secrets come from environment variables or user secrets.
- JSON uses System.Text.Json with a source-generated `JsonSerializerContext`.
- Logging uses `[LoggerMessage]` source-generated methods with structured placeholders and
  carries no secrets or personal data.
- Outgoing HTTP goes through `IHttpClientFactory` typed clients with the standard resilience
  handler.

## Quality

- Analyzer warnings are fixed at the source; a rare justified suppression carries a comment
  with the reason.
- Performance work starts from a BenchmarkDotNet measurement; `Span<T>` and pooling go where
  the measurement points.
- Package versions live in `Directory.Packages.props`, after a license check.
