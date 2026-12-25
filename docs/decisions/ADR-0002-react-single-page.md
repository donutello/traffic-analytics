# ADR-0002: the frontend is one React page that only talks JSON to /api

status: accepted
date: 2026-10-17

## Context

The dashboard has a zoomable chart, a map with a linked panel and a comparison, all in one view.

## Decision

The frontend is a single-page React app in TypeScript, built with Vite, with plain CSS. It gets all data with `fetch` from `/api`.

## Consequences

- The frontend can be linted and built on its own.
- Without the backend the page stays empty.
- Building it needs Node.js in addition to Python.

## Rejected options

- **Server-rendered templates.** One language and no build step, but a linked chart, map and panel need a lot of JavaScript anyway.
- **Next.js.** Gives routing and server rendering, which one page does not use, and needs a second server.
