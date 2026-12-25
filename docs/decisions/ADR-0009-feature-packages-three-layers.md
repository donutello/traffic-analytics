# ADR-0009: each backend feature is a package of controllers, services and repositories

status: accepted
date: 2026-11-14

## Context

The course asks for a modular backend with a three-layer architecture.

## Decision

Each feature is a package under `backend/`: `controllers.py` holds routes and parameter checks, `services.py` the logic, `repositories.py` the SQL. Only `backend/db.py` opens connections.

## Consequences

- A new endpoint touches one folder.
- More files and more forwarding than a small API strictly needs.

## Rejected options

- **One module for everything.** Less code to jump between, but it mixes five features with HTTP and SQL.
- **Top-level layer packages.** The textbook layout, but every feature would be spread over three places.
