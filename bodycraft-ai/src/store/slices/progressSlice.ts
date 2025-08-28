import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface ProgressPoint {
  date: string;
  weightKg?: number;
  bodyFatPercent?: number;
  notes?: string;
}

interface ProgressState {
  history: ProgressPoint[];
}

const initialState: ProgressState = {
  history: [],
};

const progressSlice = createSlice({
  name: 'progress',
  initialState,
  reducers: {
    addProgress(state, action: PayloadAction<ProgressPoint>) {
      state.history.unshift(action.payload);
    },
    clearProgress(state) {
      state.history = [];
    },
  },
});

export const { addProgress, clearProgress } = progressSlice.actions;
export default progressSlice.reducer;

