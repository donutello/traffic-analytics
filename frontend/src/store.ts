import { configureStore, createSlice } from '@reduxjs/toolkit'
import { useSelector } from 'react-redux'

// What the whole page is looking at. An empty string means "not chosen yet".
const view = createSlice({
  name: 'view',
  initialState: { road: '', sensor: '' },
  reducers: {
    // Every action just merges its fields into the state.
    show: (state, action) => ({ ...state, ...action.payload }),
  },
})

export const { show } = view.actions
export const store = configureStore({ reducer: view.reducer })
export const useView = () => useSelector((state: ReturnType<typeof store.getState>) => state)
