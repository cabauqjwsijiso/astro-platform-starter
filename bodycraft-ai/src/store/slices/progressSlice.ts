import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface ProgressPoint {
  date: number;
  weightKg?: number;
  bodyFatPercent?: number;
  muscleMassPercent?: number;
}

export interface ProgressState {
  history: ProgressPoint[];
  goals: { weekly?: number; monthly?: number };
}

const initialState: ProgressState = {
  history: [],
  goals: {}
};

const progressSlice = createSlice({
  name: 'progress',
  initialState,
  reducers: {
    addProgressPoint: (state, action: PayloadAction<ProgressPoint>) => { state.history.push(action.payload); },
    setGoals: (state, action: PayloadAction<ProgressState['goals']>) => { state.goals = action.payload; },
    resetProgress: () => initialState
  }
});

export const { addProgressPoint, setGoals, resetProgress } = progressSlice.actions;
export default progressSlice.reducer;

