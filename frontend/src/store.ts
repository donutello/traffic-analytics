import { configureStore } from '@reduxjs/toolkit'
import { useDispatch, useSelector } from 'react-redux'
import { dashboardReducers, patchDashboard, restoreDashboard, selectDashboard } from './dashboardState'
import { ZOOM_ORDER } from './types'
import { parseState, serializeState } from './urlState'

export function createDashboardStore(search = '') {
  const store = configureStore({ reducer: dashboardReducers })
  store.dispatch(restoreDashboard(parseState(search)))
  return store
}

type DashboardStore = ReturnType<typeof createDashboardStore>
type RootState = ReturnType<DashboardStore['getState']>
type AppDispatch = DashboardStore['dispatch']

export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()

export const zoomDashboard = (from: string, to: string) => (dispatch: AppDispatch, getState: () => RootState) => {
  const { granularity } = getState().filters
  const next = ZOOM_ORDER[ZOOM_ORDER.indexOf(granularity) + 1]
  if (next) dispatch(patchDashboard({ from, to, granularity: next, anomaly: '' }))
}

/** Connect before mounting React so the first render already reflects the deep link. */
export function syncDashboardHistory(store: DashboardStore, browser: Pick<Window, 'location' | 'history' | 'addEventListener' | 'removeEventListener'>) {
  const address = (search: string) => browser.location.pathname + search + browser.location.hash
  let previous = serializeState(selectDashboard(store.getState()))
  if (previous !== browser.location.search) browser.history.replaceState(browser.history.state, '', address(previous))

  const unsubscribe = store.subscribe(() => {
    const search = serializeState(selectDashboard(store.getState()))
    if (search === previous) return
    previous = search
    if (search !== browser.location.search) browser.history.pushState(null, '', address(search))
  })

  const onPop = () => {
    const restored = parseState(browser.location.search)
    previous = serializeState(restored)
    store.dispatch(restoreDashboard(restored))
  }
  browser.addEventListener('popstate', onPop)
  return () => {
    unsubscribe()
    browser.removeEventListener('popstate', onPop)
  }
}
