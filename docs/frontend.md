# The frontend, file by file

About 300 lines in `frontend/src/`. It is one page, and everything on it follows from one small state.

## The idea

`store.ts` holds what the page is looking at: `road`, `sensor`, `anomaly` (the open one), `from`, `to` and `granularity`. A component reads it with `useView()` and changes it with `dispatch(show({...}))`, which merges the given fields into the state. When a value changes, the components that use it build a new URL, `useApi` fetches it, and they redraw.

```
click → dispatch(show(...)) → store changes → new /api/... url → useApi fetches → redraw
```

## Files, in reading order

| File | What it does |
| --- | --- |
| `main.tsx` | puts `App` on the page inside the Redux `Provider` |
| `store.ts` | the one slice and its one action |
| `useApi.ts` | a hook: fetch a URL, return the JSON when it has arrived |
| `App.tsx` | the selects; picks the default road and sensor; loads sensors and anomalies; lays out the parts |
| `Chart.tsx` | the series chart (ECharts) and the drill-down (FR1, FR2) |
| `MapView.tsx` | the sensor map (Leaflet) (FR3) |
| `Details.tsx` | the side panel: list of anomalies, or one anomaly (FR3) |
| `Comparison.tsx` | our findings against the corporate system (FR4) |

## The parts that are not obvious

- **`useEffect`** runs after React has drawn the page. The chart and the map are not React components, so an effect creates them on an empty `div`, and the function it returns destroys them before the next run.
- **The list after `useEffect`** (`[points, anomalies, ...]`) says when to run it again: only when one of these changes.
- **`useRef`** gives the effect the real DOM element of that `div`.
- **`useMemo` in `App.tsx`**: `filter` makes a new array on every render, and a new array would make the chart redraw every time. `useMemo` keeps the old one until the data or the sensor changes.
- **`stale` in `useApi`**: if the user switches sensor before the first answer arrives, the late answer is ignored.
- **`key`** in lists lets React tell the items apart.
- **The default road** is derived, not stored: while `view.road` is empty, `App` uses the first real road.
- **Chart states**: there are three lines, one per state, and each has `null` where the point belongs to another state, which leaves a gap.
- **Drill-down**: a week starts on Monday, so its days are that date plus six.

## What it deliberately does not do (ADR-0012)

No error messages or loading indicators, no dark theme, no filters, no sorting, no shareable links, no frontend tests and no types for API answers (their shapes are the Pydantic models, shown at `/docs` of the backend). The chart imports all of ECharts, so the script is about 450 kB compressed.
