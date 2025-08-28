import { configureStore } from '@reduxjs/toolkit';
import userReducer from './slices/userSlice';
import scanReducer from './slices/scanSlice';
import workoutReducer from './slices/workoutSlice';
import nutritionReducer from './slices/nutritionSlice';
import progressReducer from './slices/progressSlice';

export const store = configureStore({
  reducer: {
    user: userReducer,
    scan: scanReducer,
    workout: workoutReducer,
    nutrition: nutritionReducer,
    progress: progressReducer,
  },
  middleware: (getDefault) => getDefault({ serializableCheck: false })
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

