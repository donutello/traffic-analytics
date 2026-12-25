import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { useEffect, useRef } from 'react'
import { useDispatch } from 'react-redux'
import { show } from './store.ts'

export default function MapView({ sensors, selected }) {
  const dispatch = useDispatch()
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const map = L.map(box.current)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '&copy; OpenStreetMap' }).addTo(map)
    const markers = sensors.map(({ geometry, properties: p }) => {
      // Purple: has a mega-anomaly. Red: has anomalies. Grey: none. Thick edge: selected.
      const color = p.is_mega ? '#a21caf' : p.anomaly_count ? '#dc2626' : '#94a3b8'
      // GeoJSON is [longitude, latitude], Leaflet wants the reverse.
      return L.circleMarker([geometry.coordinates[1], geometry.coordinates[0]], {
        color,
        weight: p.id === selected ? 6 : 2,
      })
        .bindTooltip(`${p.name}: аномалий ${p.anomaly_count}`)
        .on('click', () => dispatch(show({ sensor: p.id, anomaly: '' })))
        .addTo(map)
    })
    map.fitBounds(L.featureGroup(markers).getBounds().pad(0.3))
    return () => {
      map.remove()
    }
  }, [sensors, selected, dispatch])

  return <div ref={box} style={{ height: 360 }} />
}
