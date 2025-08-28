import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface ScanMetrics {
  muscleMassPercent: number | null;
  bodyFatDistribution: Record<string, number>; // area -> percent
  weakPoints: string[];
  asymmetries: string[];
  bmrEstimateKcal: number | null;
}

export interface ScanState {
  lastScanAt: number | null;
  metrics: ScanMetrics;
}

const initialState: ScanState = {
  lastScanAt: null,
  metrics: {
    muscleMassPercent: null,
    bodyFatDistribution: {},
    weakPoints: [],
    asymmetries: [],
    bmrEstimateKcal: null
  }
};

const scanSlice = createSlice({
  name: 'scan',
  initialState,
  reducers: {
    setScanResult: (state, action: PayloadAction<Partial<ScanState>>) => ({ ...state, ...action.payload }),
    resetScan: () => initialState
  }
});

export const { setScanResult, resetScan } = scanSlice.actions;
export default scanSlice.reducer;

