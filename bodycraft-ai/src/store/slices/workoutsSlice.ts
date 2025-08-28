import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type ExerciseLevel = 'beginner' | 'intermediate' | 'advanced';

export interface Exercise {
  id: string;
  name: string;
  level: ExerciseLevel;
  primaryMuscles: string[];
  secondaryMuscles?: string[];
  tutorialVideo?: string;
  reps?: number;
  sets?: number;
  durationSec?: number;
}

export interface WorkoutPlan {
  id: string;
  goal: string;
  level: ExerciseLevel;
  date: string;
  exercises: Exercise[];
}

interface WorkoutsState {
  plans: WorkoutPlan[];
}

const initialState: WorkoutsState = {
  plans: [],
};

const workoutsSlice = createSlice({
  name: 'workouts',
  initialState,
  reducers: {
    addPlan(state, action: PayloadAction<WorkoutPlan>) {
      state.plans.unshift(action.payload);
    },
    clearPlans(state) {
      state.plans = [];
    },
  },
});

export const { addPlan, clearPlans } = workoutsSlice.actions;
export default workoutsSlice.reducer;

