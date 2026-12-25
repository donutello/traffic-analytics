# ADR-0012: the frontend does only what the requirements ask

status: accepted
date: 2026-12-25

## Context

The dashboard is a student project that its author has to explain line by line.

## Decision

A frontend feature is added only when `docs/requirements.md` asks for it. No theming, caching, loading animations or abstractions for later.

## Consequences

- The whole frontend can be read in one sitting.
- Links do not keep the view, tables do not sort, a failed request shows nothing and there are no frontend tests.

## Rejected options

- **A polished product.** Nicer to use, but every extra is code that must be understood and kept working.
