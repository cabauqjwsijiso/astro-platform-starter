import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { BodyScanResult, CameraFrame } from '../../types';
import { BodyScanService } from '../../services/BodyScanService';

interface BodyScanState {
  scans: BodyScanResult[];
  currentScan: BodyScanResult | null;
  isScanning: boolean;
  isProcessing: boolean;
  error: string | null;
  scanProgress: number;
}

const initialState: BodyScanState = {
  scans: [],
  currentScan: null,
  isScanning: false,
  isProcessing: false,
  error: null,
  scanProgress: 0,
};

// Async thunks
export const startBodyScan = createAsyncThunk(
  'bodyScan/start',
  async (userId: string) => {
    return await BodyScanService.initializeScan(userId);
  }
);

export const processFrame = createAsyncThunk(
  'bodyScan/processFrame',
  async ({ frame, scanId }: { frame: CameraFrame; scanId: string }) => {
    return await BodyScanService.processFrame(frame, scanId);
  }
);

export const completeScan = createAsyncThunk(
  'bodyScan/complete',
  async (scanId: string) => {
    return await BodyScanService.completeScan(scanId);
  }
);

export const fetchUserScans = createAsyncThunk(
  'bodyScan/fetchUserScans',
  async (userId: string) => {
    return await BodyScanService.getUserScans(userId);
  }
);

export const analyzeScanResults = createAsyncThunk(
  'bodyScan/analyze',
  async (scanId: string) => {
    return await BodyScanService.analyzeScan(scanId);
  }
);

const bodyScanSlice = createSlice({
  name: 'bodyScan',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    updateScanProgress: (state, action: PayloadAction<number>) => {
      state.scanProgress = action.payload;
    },
    resetScan: (state) => {
      state.currentScan = null;
      state.isScanning = false;
      state.isProcessing = false;
      state.scanProgress = 0;
      state.error = null;
    },
    setScanningState: (state, action: PayloadAction<boolean>) => {
      state.isScanning = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Start scan
      .addCase(startBodyScan.pending, (state) => {
        state.isScanning = true;
        state.error = null;
        state.scanProgress = 0;
      })
      .addCase(startBodyScan.fulfilled, (state, action) => {
        state.currentScan = action.payload;
        state.scanProgress = 10;
      })
      .addCase(startBodyScan.rejected, (state, action) => {
        state.isScanning = false;
        state.error = action.error.message || 'Failed to start scan';
      })
      // Process frame
      .addCase(processFrame.pending, (state) => {
        state.isProcessing = true;
      })
      .addCase(processFrame.fulfilled, (state, action) => {
        state.isProcessing = false;
        if (action.payload.progress) {
          state.scanProgress = action.payload.progress;
        }
      })
      .addCase(processFrame.rejected, (state, action) => {
        state.isProcessing = false;
        state.error = action.error.message || 'Frame processing failed';
      })
      // Complete scan
      .addCase(completeScan.pending, (state) => {
        state.isProcessing = true;
      })
      .addCase(completeScan.fulfilled, (state, action) => {
        state.isProcessing = false;
        state.isScanning = false;
        state.currentScan = action.payload;
        state.scans.push(action.payload);
        state.scanProgress = 100;
      })
      .addCase(completeScan.rejected, (state, action) => {
        state.isProcessing = false;
        state.error = action.error.message || 'Failed to complete scan';
      })
      // Fetch user scans
      .addCase(fetchUserScans.fulfilled, (state, action) => {
        state.scans = action.payload;
      })
      // Analyze scan
      .addCase(analyzeScanResults.pending, (state) => {
        state.isProcessing = true;
      })
      .addCase(analyzeScanResults.fulfilled, (state, action) => {
        state.isProcessing = false;
        const scanIndex = state.scans.findIndex(scan => scan.id === action.payload.id);
        if (scanIndex !== -1) {
          state.scans[scanIndex] = action.payload;
        }
        if (state.currentScan?.id === action.payload.id) {
          state.currentScan = action.payload;
        }
      })
      .addCase(analyzeScanResults.rejected, (state, action) => {
        state.isProcessing = false;
        state.error = action.error.message || 'Scan analysis failed';
      });
  },
});

export const { clearError, updateScanProgress, resetScan, setScanningState } = bodyScanSlice.actions;
export default bodyScanSlice.reducer;