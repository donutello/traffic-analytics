import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface UiState {
  selectedRoad: string;
  selectedSensor: string | null;
  periodFrom: string;
  periodTo: string;
  granularity: 'week' | 'day' | 'hour';
}

const initialState: UiState = {
  selectedRoad: 'a133',
  selectedSensor: null,
  periodFrom: '2023-01-01',
  periodTo: '2026-10-01',
  granularity: 'week',
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setSelectedRoad(state, action: PayloadAction<string>) {
      state.selectedRoad = action.payload;
      state.selectedSensor = null;
    },
    setSelectedSensor(state, action: PayloadAction<string | null>) {
      state.selectedSensor = action.payload;
    },
    setPeriod(
      state,
      action: PayloadAction<{ from: string; to: string }>
    ) {
      state.periodFrom = action.payload.from;
      state.periodTo = action.payload.to;
    },
    setGranularity(
      state,
      action: PayloadAction<'week' | 'day' | 'hour'>
    ) {
      state.granularity = action.payload;
    },
  },
});

export const {
  setSelectedRoad,
  setSelectedSensor,
  setPeriod,
  setGranularity,
} = uiSlice.actions;

export default uiSlice.reducer;
