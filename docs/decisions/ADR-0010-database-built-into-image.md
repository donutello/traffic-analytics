# ADR-0010: the database is built from committed results inside the image

status: accepted
date: 2026-12-25

## Context

The database holds nothing that is not in `analysis/output/` (ADR-0004), and a server has to answer within seconds of being started.

## Decision

Building the container image runs `python -m backend.load`, and the image carries the resulting database. A start copies it to a writable directory and serves. Outside the container the same command builds a local file.

## Consequences

- The server starts at once and always shows what was committed when the image was built. There are no migrations.
- A new result needs a new image, and a broken set fails the image build.

## Rejected options

- **Import at every start.** The image stays smaller and data and code can be updated apart, but the server answers nothing until the import ends.
- **A hosted database.** Survives restarts and is shared between servers, but needs an account and a secret to store a copy of what git has.
