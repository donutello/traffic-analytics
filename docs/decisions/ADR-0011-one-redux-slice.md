# ADR-0011: the shared view lives in one Redux Toolkit slice

status: accepted
date: 2026-12-25

## Context

The selected road, sensor, period, detail level and anomaly are read and changed by the chart, the map, the panel and the comparison.

## Decision

These values live in one slice in `frontend/src/store.ts`. Data fetched from the API and anything only one component needs stay in that component.

## Consequences

- Every change of the view is a named action in one file.
- Two dependencies and some setup that `useState` would not need.

## Rejected options

- **useState in App, passed as props.** Less code and no dependency, but the values would be threaded through every component.
- **Several slices with URL history.** Gives shareable links and Back navigation, at several times the code.
