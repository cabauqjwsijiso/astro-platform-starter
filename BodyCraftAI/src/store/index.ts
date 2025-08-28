import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux';
import userSlice from './slices/userSlice';
import bodyScanSlice from './slices/bodyScanSlice';
import workoutSlice from './slices/workoutSlice';
import nutritionSlice from './slices/nutritionSlice';
import progressSlice from './slices/progressSlice';
import chatSlice from './slices/chatSlice';

export const store = configureStore({
  reducer: {
    user: userSlice,
    bodyScans: bodyScanSlice,
    workouts: workoutSlice,
    nutrition: nutritionSlice,
    progress: progressSlice,
    chat: chatSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;