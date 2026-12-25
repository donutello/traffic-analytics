# ADR-0001: one FastAPI app serves the API and the built frontend

status: accepted
date: 2026-10-17

## Context

The dashboard reads the results of the road modules and saves no user input. Most of the team writes Python, and there is one small server to run.

## Decision

The backend is FastAPI on Python. It answers JSON under `/api` and serves the built frontend from `frontend/dist` under `/`, from one process.

## Consequences

- One language for the backend and the road modules, so the backend imports the contract models directly (ADR-0006).
- One address, so there is no CORS setup.
- Anything like accounts or an admin page would have to be written by hand.

## Rejected options

- **Django.** Brings an admin panel and an ORM for free, but that is much more to learn than a read-only API needs.
- **A separate web server for the frontend.** Serves static files better, but it is a second thing to configure and deploy.
