# ADR-0008: ECharts and Leaflet are used directly, without React wrappers

status: accepted
date: 2026-10-31

## Context

The dashboard needs a long zoomable time series with marked intervals, and a map with a few clickable markers.

## Decision

The chart is ECharts and the map is Leaflet with OpenStreetMap tiles. Each is created in a `useEffect` on a plain `div`.

## Consequences

- Zoom and marked intervals are built in, and no wrapper has to keep up with React versions.
- Creating and disposing of each instance is our code.
- The map background needs network access.

## Rejected options

- **react-leaflet and echarts-for-react.** Declarative components, but each is one more dependency to learn for two small uses.
- **Chart.js.** Smaller, but zoom and interval marks need plugins.
