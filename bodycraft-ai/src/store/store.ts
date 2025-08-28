import { configureStore } from '@reduxjs/toolkit';
import userReducer from './slices/userSlice';
import scansReducer from './slices/scansSlice';
import workoutsReducer from './slices/workoutsSlice';
import nutritionReducer from './slices/nutritionSlice';
import progressReducer from './slices/progressSlice';

export const store = configureStore({
  reducer: {
    user: userReducer,
    scans: scansReducer,
    workouts: workoutsReducer,
    nutrition: nutritionReducer,
    progress: progressReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

