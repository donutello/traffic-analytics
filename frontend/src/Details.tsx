import { useDispatch } from 'react-redux'
import { show, useView } from './store.ts'
import { useApi } from './useApi.ts'

// The side panel: the open anomaly, or else the list of the sensor's anomalies.
export default function Details({ anomalies }) {
  const { anomaly } = useView()
  const dispatch = useDispatch()
  const a = useApi(anomaly ? `/api/anomalies/${anomaly}` : '')

  if (!a)
    return (
      <div className="panel">
        <h2>Аномалии датчика: {anomalies.length}</h2>
        {anomalies.map((item) => (
          <p key={item.id}>
            <button onClick={() => dispatch(show({ anomaly: item.id }))}>
              {item.starts_label} · {item.type_label} {item.is_mega && <b>МЕГА</b>}
            </button>
          </p>
        ))}
      </div>
    )

  return (
    <div className="panel">
      <button onClick={() => dispatch(show({ anomaly: '' }))}>← к списку</button>
      <h2>
        {a.type_label} {a.is_mega && <b>МЕГА</b>}
      </h2>
      <p>{[a.sensor_name, a.category_label, a.level_label, a.source_label].join(' · ')}</p>
      <p>
        {a.starts_label} — {a.ends_label} ({a.duration_label})
      </p>
      <p>
        Факт / норма: {a.actual ?? '—'} / {a.expected ?? '—'}, отклонение: {a.deviation_pct ?? '—'} %
      </p>
      <p>{a.description}</p>
      {a.event && (
        <p>
          <b>{a.event.title}</b> ({a.event.date_label}). {a.event.description} <a href={a.event.source_url}>источник</a>
        </p>
      )}
    </div>
  )
}
