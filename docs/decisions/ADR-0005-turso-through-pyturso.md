# ADR-0005: the database is Turso through pyturso, queried in plain SQL

status: accepted
date: 2026-12-25

## Context

The data is read-only for the dashboard and can always be rebuilt from files (ADR-0004). A database server would be extra work for everyone.

## Decision

The database is a local file opened with `pyturso`, the Turso engine written in Rust. Queries are plain SQL without an ORM.

## Consequences

- No server, account or container is needed to have a database.
- The engine is younger than SQLite and not fully compatible with it: `WITHOUT ROWID` tables cannot be used.
- `pyturso` has no ready-made Windows package, so on Windows it needs WSL, a Rust toolchain or the container image.

## Rejected options

- **libsql.** Has Windows packages, but it is a fork of SQLite's C code and Turso's development has moved to the Rust engine.
- **The built-in sqlite3.** The most mature choice and no dependency at all, but the project is meant to use Turso.
- **PostgreSQL.** A full server database, which everyone would have to install for data that is rebuilt from files.
