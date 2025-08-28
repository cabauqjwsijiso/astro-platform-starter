import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { ProgressData, BodyMeasurements } from '../../types';
import { ProgressService } from '../../services/ProgressService';

interface ProgressState {
  progressData: ProgressData[];
  currentProgress: ProgressData | null;
  isLoading: boolean;
  error: string | null;
  goals: {
    targetWeight?: number;
    targetBodyFat?: number;
    targetMuscle?: number;
  };
  achievements: Achievement[];
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  dateEarned: Date;
  icon: string;
  category: 'weight' | 'muscle' | 'workout' | 'consistency';
}

const initialState: ProgressState = {
  progressData: [],
  currentProgress: null,
  isLoading: false,
  error: null,
  goals: {},
  achievements: [],
};

// Async thunks
export const addProgressEntry = createAsyncThunk(
  'progress/addEntry',
  async (progressData: Omit<ProgressData, 'date'>) => {
    return await ProgressService.addProgressEntry({
      ...progressData,
      date: new Date(),
    });
  }
);

export const updateProgressEntry = createAsyncThunk(
  'progress/updateEntry',
  async ({ date, updates }: {
    date: Date;
    updates: Partial<ProgressData>;
  }) => {
    return await ProgressService.updateProgressEntry(date, updates);
  }
);

export const fetchProgressHistory = createAsyncThunk(
  'progress/fetchHistory',
  async ({ userId, startDate, endDate }: {
    userId: string;
    startDate: Date;
    endDate: Date;
  }) => {
    return await ProgressService.getProgressHistory(userId, startDate, endDate);
  }
);

export const uploadProgressPhoto = createAsyncThunk(
  'progress/uploadPhoto',
  async ({ userId, photoUri, date }: {
    userId: string;
    photoUri: string;
    date: Date;
  }) => {
    return await ProgressService.uploadProgressPhoto(userId, photoUri, date);
  }
);

export const calculateProgressTrends = createAsyncThunk(
  'progress/calculateTrends',
  async ({ userId, metric, period }: {
    userId: string;
    metric: 'weight' | 'bodyFat' | 'muscle';
    period: 'week' | 'month' | '3months' | '6months';
  }) => {
    return await ProgressService.calculateTrends(userId, metric, period);
  }
);

export const checkAchievements = createAsyncThunk(
  'progress/checkAchievements',
  async (userId: string) => {
    return await ProgressService.checkForNewAchievements(userId);
  }
);

export const generateProgressReport = createAsyncThunk(
  'progress/generateReport',
  async ({ userId, period }: {
    userId: string;
    period: 'week' | 'month' | '3months';
  }) => {
    return await ProgressService.generateProgressReport(userId, period);
  }
);

const progressSlice = createSlice({
  name: 'progress',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setProgressGoals: (state, action: PayloadAction<{
      targetWeight?: number;
      targetBodyFat?: number;
      targetMuscle?: number;
    }>) => {
      state.goals = { ...state.goals, ...action.payload };
    },
    updateCurrentProgress: (state, action: PayloadAction<Partial<ProgressData>>) => {
      if (state.currentProgress) {
        state.currentProgress = { ...state.currentProgress, ...action.payload };
      }
    },
    addMeasurement: (state, action: PayloadAction<{
      measurement: keyof BodyMeasurements;
      value: number;
    }>) => {
      if (state.currentProgress) {
        if (!state.currentProgress.measurements) {
          state.currentProgress.measurements = {} as BodyMeasurements;
        }
        state.currentProgress.measurements[action.payload.measurement] = action.payload.value;
      }
    },
    markAchievementAsSeen: (state, action: PayloadAction<string>) => {
      const achievement = state.achievements.find(a => a.id === action.payload);
      if (achievement) {
        // Mark as seen (could add a 'seen' property to Achievement interface)
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Add progress entry
      .addCase(addProgressEntry.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(addProgressEntry.fulfilled, (state, action) => {
        state.isLoading = false;
        state.progressData.push(action.payload);
        state.currentProgress = action.payload;
      })
      .addCase(addProgressEntry.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to add progress entry';
      })
      // Update progress entry
      .addCase(updateProgressEntry.fulfilled, (state, action) => {
        const index = state.progressData.findIndex(
          p => p.date.toDateString() === action.payload.date.toDateString()
        );
        if (index !== -1) {
          state.progressData[index] = action.payload;
        }
        if (state.currentProgress?.date.toDateString() === action.payload.date.toDateString()) {
          state.currentProgress = action.payload;
        }
      })
      // Fetch progress history
      .addCase(fetchProgressHistory.fulfilled, (state, action) => {
        state.progressData = action.payload.sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
        );
        if (action.payload.length > 0) {
          state.currentProgress = action.payload[0];
        }
      })
      // Upload progress photo
      .addCase(uploadProgressPhoto.fulfilled, (state, action) => {
        if (state.currentProgress) {
          if (!state.currentProgress.photos) {
            state.currentProgress.photos = [];
          }
          state.currentProgress.photos.push(action.payload);
        }
      })
      // Check achievements
      .addCase(checkAchievements.fulfilled, (state, action) => {
        state.achievements = [...state.achievements, ...action.payload];
      });
  },
});

export const {
  clearError,
  setProgressGoals,
  updateCurrentProgress,
  addMeasurement,
  markAchievementAsSeen,
} = progressSlice.actions;

export default progressSlice.reducer;