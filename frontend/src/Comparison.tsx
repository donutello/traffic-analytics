import { useDispatch } from 'react-redux'
import { show, useView } from './store.ts'
import { useApi } from './useApi.ts'

// Our findings against the corporate system's for the chosen road and period.
export default function Comparison({ road }) {
  const { from, to } = useView()
  const dispatch = useDispatch()
  const result = useApi(`/api/comparison?road=${road}&from=${from}&to=${to}`)?.roads[0]
  if (!result) return null
  const { totals, shares } = result

  const open = (a) => {
    dispatch(show({ sensor: a.sensor_id, anomaly: a.id }))
    window.scrollTo(0, 0)
  }

  const table = (title: string, items) => (
    <>
      <h3>
        {title}: {items.length}
      </h3>
      <div className="panel">
        <table>
          <tbody>
            {items.map((a, i) => (
              // One finding can match several, so the id alone may repeat.
              <tr key={i} onClick={() => open(a)}>
                <td>{a.starts_label}</td>
                <td>{a.sensor_name}</td>
                <td>{a.type_label}</td>
                <td>{a.level_label}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )

  return (
    <section>
      <h2>Сравнение алгоритмов</h2>
      <p>
        Наш алгоритм: {totals.ours} · корпоративная система: {totals.corporate} · совпавших пар: {totals.both}
      </p>
      <p>
        Наших находок подтверждено: {shares.ours_found_pct} % · корпоративных найдено нами: {shares.corporate_found_pct}{' '}
        %
      </p>
      {table(
        'Найдено обоими',
        result.both_found.map((pair) => pair.ours),
      )}
      {table('Только нами', result.only_ours)}
      {table('Только корпоративной системой', result.only_corporate)}
    </section>
  )
}
