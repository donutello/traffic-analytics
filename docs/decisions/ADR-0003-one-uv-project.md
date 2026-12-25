# ADR-0003: all Python is one uv project and analysts edit only their module

status: accepted
date: 2026-10-17

## Context

Six people work on four road modules, a backend and a frontend, and the modules and the backend share the data contract.

## Decision

Everything lives in one repository with one `pyproject.toml` at the root. Each analyst works only inside their own `analysis/<road>/` directory.

## Consequences

- One command sets up everything and one set of checks covers it.
- Everyone installs every dependency, including ones their part never uses.

## Rejected options

- **A project per part.** Cleaner borders, but the contract would have to be published as a package between them.
- **A repository per part.** Independent history and permissions, but one contract change would need several pull requests at once.
