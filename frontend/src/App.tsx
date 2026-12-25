import { useDispatch } from 'react-redux'
import Chart from './Chart.tsx'
import { show, useView, wholePeriod } from './store.ts'
import { useApi } from './useApi.ts'

export default function App() {
  const view = useView()
  const dispatch = useDispatch()
  const roads = useApi('/api/meta')?.roads
  // The first real road and its first sensor, until the user picks. "_example" is made-up data.
  const road = view.road || roads?.find((r) => r.code !== '_example').code
  const sensors = useApi(road ? `/api/sensors?road=${road}` : '')?.features
  const sensor = view.sensor || sensors?.[0].properties.id

  return (
    <main>
      <h1>Аномалии трафика</h1>
      <p>
        <select value={road} onChange={(e) => dispatch(show({ road: e.target.value, sensor: '', ...wholePeriod }))}>
          {roads?.map((r) => (
            <option key={r.code} value={r.code}>
              {r.name}
            </option>
          ))}
        </select>{' '}
        <select value={sensor} onChange={(e) => dispatch(show({ sensor: e.target.value }))}>
          {sensors?.map(({ properties }) => (
            <option key={properties.id} value={properties.id}>
              {properties.name}
            </option>
          ))}
        </select>{' '}
        <button onClick={() => dispatch(show(wholePeriod))}>Весь период</button>
      </p>
      {sensor && <Chart sensor={sensor} />}
    </main>
  )
}
