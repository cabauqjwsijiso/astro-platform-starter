import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface BodyScanMetrics {
  muscleMassPercent: number | null;
  bodyFatDistribution: Record<string, number> | null;
  weaknessPoints: string[];
  asymmetries: string[];
  timestamp: number;
}

export interface ScansState {
  scans: BodyScanMetrics[];
}

const initialState: ScansState = {
  scans: [],
};

const scansSlice = createSlice({
  name: 'scans',
  initialState,
  reducers: {
    addScan(state, action: PayloadAction<BodyScanMetrics>) {
      state.scans.unshift(action.payload);
    },
    clearScans(state) {
      state.scans = [];
    },
  },
});

export const { addScan, clearScans } = scansSlice.actions;
export default scansSlice.reducer;

