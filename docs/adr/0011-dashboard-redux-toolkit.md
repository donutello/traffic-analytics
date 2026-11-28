# 0011. Redux Toolkit for dashboard state

- Status: accepted
- Date: 2026-11-28
- Author: @technostd

## Context

The toolbar, chart, map and algorithm comparison share the current dashboard view. A deep link can restore the filters, date window, chart granularity, section and selected anomaly. Browser Back and Forward should restore that same view.

## Decision

Redux Toolkit owns the shared view in filter and navigation slices. A single patch can update both slices, so a chart drill-down changes the date window and granularity and closes the anomaly panel in one action. A memoized selector combines the slices for the dashboard.

The existing URL codec initializes the store from the query string. Dashboard changes add browser-history entries and browser navigation restores the store. Components continue resolving unset filters against API data. API responses, table sorting, chart interactions at the finest granularity and the theme keep their existing lifecycle.

## Alternatives

An application-level React hook could continue to expose the view through props or context. Redux Toolkit gives the dashboard explicit transitions that can be tested independently of React and browser history.

## Consequences

New shared filters need a slice entry and a URL codec update when they must survive a shared link. The dashboard gains Redux Toolkit and React Redux dependencies. The API contract and existing query parameters stay compatible.
