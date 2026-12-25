# ADR-0004: road modules hand data to the backend as committed files

status: accepted
date: 2026-10-17

## Context

The raw customer exports must not be published and the repository is public. The backend and frontend need data before the algorithms are finished.

## Decision

A module reads `analysis/data/raw/<road>/` (git-ignored) and writes `analysis/output/<road>/` by the data contract. The result is committed, and an import loads it into the database.

## Consequences

- Everyone works separately, and results are visible in pull request diffs.
- The server never needs the raw data.
- The repository grows with the hourly series.

## Rejected options

- **Modules write into the database.** No import step, but every table change would break four modules at once.
- **The backend runs the modules.** Results are never stale, but the server would need the private raw data.
