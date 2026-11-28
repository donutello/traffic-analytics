// @vitest-environment jsdom
import { expect, it, vi } from 'vitest'
import { patchDashboard, selectDashboard } from './dashboardState'
import { createDashboardStore, syncDashboardHistory, zoomDashboard } from './store'

it('updates both slices atomically and leaves unrelated filters intact', () => {
  const store = createDashboardStore('?road=a134&source=corporate&anomaly=old')
  const snapshots: ReturnType<typeof selectDashboard>[] = []
  store.subscribe(() => snapshots.push(selectDashboard(store.getState())))
  store.dispatch(patchDashboard({ sensor: 's1', anomaly: '', section: 'map' }))
  expect(snapshots).toEqual([expect.objectContaining({ road: 'a134', sensor: 's1', source: 'corporate', anomaly: '', section: 'map' })])
  store.dispatch(patchDashboard({ section: 'map' }))
  expect(snapshots[1]).toBe(snapshots[0])
})

it('preserves the exact chart window in history and restores filters on Back and Forward', async () => {
  window.history.replaceState(null, '', '/?section=compare&road=a134&source=ours&anomaly=a1#dashboard')
  const store = createDashboardStore(window.location.search)
  const disconnect = syncDashboardHistory(store, window)
  const push = vi.spyOn(window.history, 'pushState')
  const read = () => selectDashboard(store.getState())
  const navigate = (direction: 'back' | 'forward') => new Promise<void>((resolve) => {
    window.addEventListener('popstate', () => resolve(), { once: true })
    window.history[direction]()
  })

  try {
    expect(read()).toMatchObject({ section: 'compare', road: 'a134', source: 'ours', anomaly: 'a1' })
    store.dispatch(patchDashboard({ section: 'overview', source: 'corporate', granularity: 'day' }))
    const from = '2026-01-03T08:00:00+03:00'
    const to = '2026-01-03T14:00:00+03:00'
    store.dispatch(zoomDashboard(from, to))
    expect(read()).toMatchObject({ from, to, granularity: 'hour', anomaly: '', source: 'corporate' })
    expect(new URLSearchParams(window.location.search).get('from')).toBe(from)
    expect(window.location.hash).toBe('#dashboard')
    store.dispatch(zoomDashboard('2026-01-04', '2026-01-05'))
    expect(push).toHaveBeenCalledTimes(2)

    await navigate('back')
    expect(read()).toMatchObject({ granularity: 'day', from: '', anomaly: 'a1' })
    await navigate('back')
    expect(read()).toMatchObject({ section: 'compare', source: 'ours' })
    await navigate('forward')
    await navigate('forward')
    expect(read()).toMatchObject({ from, to, granularity: 'hour', source: 'corporate' })
    expect(push).toHaveBeenCalledTimes(2)
  } finally {
    push.mockRestore()
    disconnect()
  }
})
