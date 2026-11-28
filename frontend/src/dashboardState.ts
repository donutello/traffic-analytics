import { createAction, createSelector, createSlice } from '@reduxjs/toolkit'
import { DEFAULT_STATE, type UrlState } from './urlState'

export const patchDashboard = createAction<Partial<UrlState>>('dashboard/patch')
export const restoreDashboard = createAction<UrlState>('dashboard/restore')

type Filters = Omit<UrlState, 'anomaly' | 'section'>
type Navigation = Pick<UrlState, 'anomaly' | 'section'>

function mergeFilters(state: Filters, patch: Partial<UrlState>): Filters {
  const {
    road = state.road,
    sensor = state.sensor,
    from = state.from,
    to = state.to,
    granularity = state.granularity,
    type = state.type,
    source = state.source,
    level = state.level,
  } = patch
  return { road, sensor, from, to, granularity, type, source, level }
}

function mergeNavigation(state: Navigation, patch: Partial<UrlState>): Navigation {
  const { anomaly = state.anomaly, section = state.section } = patch
  return { anomaly, section }
}

const filters = createSlice({
  name: 'filters',
  initialState: mergeFilters(DEFAULT_STATE, {}),
  reducers: {},
  extraReducers: (builder) => builder
    .addCase(patchDashboard, (state, { payload }) => Object.assign(state, mergeFilters(state, payload)))
    .addCase(restoreDashboard, (_, { payload }) => mergeFilters(payload, {})),
})

const navigation = createSlice({
  name: 'navigation',
  initialState: mergeNavigation(DEFAULT_STATE, {}),
  reducers: {},
  extraReducers: (builder) => builder
    .addCase(patchDashboard, (state, { payload }) => Object.assign(state, mergeNavigation(state, payload)))
    .addCase(restoreDashboard, (_, { payload }) => mergeNavigation(payload, {})),
})

export const dashboardReducers = { filters: filters.reducer, navigation: navigation.reducer }

export const selectDashboard = createSelector(
  [(state: { filters: Filters }) => state.filters, (state: { navigation: Navigation }) => state.navigation],
  (filters, navigation): UrlState => ({ ...filters, ...navigation }),
)
