import * as echarts from 'echarts'
import { useEffect, useRef } from 'react'
import { useDispatch } from 'react-redux'
import { show, useView } from './store.ts'
import { useApi } from './useApi.ts'

const STATES = { normal: ['норма', '#2563eb'], anomaly: ['аномалия', '#dc2626'], imputed: ['восстановлено', '#94a3b8'] }

// '2025-03-03' plus 6 days is '2025-03-09'.
const addDays = (day: string, days: number) => new Date(Date.parse(day) + days * 86_400_000).toISOString().slice(0, 10)

export default function Chart({ sensor, anomalies }) {
  const { from, to, granularity } = useView()
  const dispatch = useDispatch()
  const box = useRef<HTMLDivElement>(null)
  const points = useApi(`/api/series?sensor=${sensor}&from=${from}&to=${to}&granularity=${granularity}`)?.points

  useEffect(() => {
    if (!points) return
    const chart = echarts.init(box.current)
    const areas = anomalies.map((a) => [
      {
        id: a.id,
        xAxis: a.starts_at.slice(0, 19),
        itemStyle: { color: a.category === 'technical' ? '#94a3b833' : '#dc262633' },
      },
      { xAxis: a.ends_at.slice(0, 19) },
    ])
    chart.setOption({
      legend: { top: 0 },
      tooltip: { trigger: 'axis' },
      xAxis: { type: 'time' },
      yAxis: { name: 'авт./ч' },
      dataZoom: [{ type: 'inside' }, { type: 'slider' }],
      // One line per state, with gaps where the point is in another state.
      series: Object.entries(STATES).map(([state, [name, color]], index) => ({
        name,
        color,
        type: 'line',
        lineStyle: { type: state === 'imputed' ? 'dashed' : 'solid' },
        showSymbol: granularity !== 'hour',
        // slice(0, 19) drops "+03:00", so the axis shows Moscow time to everyone.
        data: points.map((p) => [p.ts.slice(0, 19), p.state === state ? p.volume : null]),
        // Anomaly intervals are shaded once: red for traffic, grey for a technical failure.
        markArea: index ? undefined : { data: areas },
      })),
    })
    // A click on a week opens its days, a click on a day opens its hours.
    // A click on a shaded area opens that anomaly.
    chart.on('click', (event: any) => {
      if (event.componentType === 'markArea') {
        dispatch(show({ anomaly: event.data.id }))
        return
      }
      const day = event.value[0]
      if (granularity === 'week') dispatch(show({ from: day, to: addDays(day, 6), granularity: 'day' }))
      if (granularity === 'day') dispatch(show({ from: day, to: day, granularity: 'hour' }))
    })
    return () => chart.dispose()
  }, [points, anomalies, granularity, dispatch])

  return (
    <>
      <div ref={box} style={{ height: 360 }} />
      <small>Клик по неделе покажет дни, клик по дню покажет часы.</small>
    </>
  )
}
