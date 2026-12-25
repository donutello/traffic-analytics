import { useMemo } from 'react'
import { useDispatch } from 'react-redux'
import Chart from './Chart.tsx'
import Comparison from './Comparison.tsx'
import Details from './Details.tsx'
import MapView from './MapView.tsx'
import { show, useView, wholePeriod } from './store.ts'
import { useApi } from './useApi.ts'

export default function App() {
  const view = useView()
  const dispatch = useDispatch()
  const roads = useApi('/api/meta')?.roads
  // The first real road and its first sensor, until the user picks. "_example" is made-up data.
  const road = view.road || roads?.find((r) => r.code !== '_example').code
  const period = `from=${view.from}&to=${view.to}`
  const sensors = useApi(road ? `/api/sensors?road=${road}&${period}` : '')?.features
  const sensor = view.sensor || sensors?.[0].properties.id
  const found = useApi(road ? `/api/anomalies?road=${road}&${period}` : '')?.anomalies
  // useMemo keeps the same array between renders, so the chart is not redrawn without a reason.
  const anomalies = useMemo(() => found?.filter((a) => a.sensor_id === sensor) ?? [], [found, sensor])

  return (
    <main>
      <h1>Аномалии трафика</h1>
      <p>
        <select
          value={road}
          onChange={(e) => dispatch(show({ road: e.target.value, sensor: '', anomaly: '', ...wholePeriod }))}
        >
          {roads?.map((r) => (
            <option key={r.code} value={r.code}>
              {r.name}
            </option>
          ))}
        </select>{' '}
        <select value={sensor} onChange={(e) => dispatch(show({ sensor: e.target.value, anomaly: '' }))}>
          {sensors?.map(({ properties }) => (
            <option key={properties.id} value={properties.id}>
              {properties.name}
            </option>
          ))}
        </select>{' '}
        <button onClick={() => dispatch(show(wholePeriod))}>Весь период</button>
      </p>
      {sensor && <Chart sensor={sensor} anomalies={anomalies} />}
      <div className="columns">
        {sensors && <MapView sensors={sensors} selected={sensor} />}
        <Details anomalies={anomalies} />
      </div>
      {road && <Comparison road={road} />}
    </main>
  )
}
