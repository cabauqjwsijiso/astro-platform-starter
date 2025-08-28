import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface ExerciseVariant {
  id: string;
  name: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  targetMuscles: string[];
  tutorialVideo?: string; // local uri or remote
}

export interface WorkoutPlanDay {
  day: string; // e.g., 'Lunedi'
  exercises: Array<{ exerciseId: string; sets: number; reps: string }>;
}

export interface WorkoutState {
  level: 'principiante' | 'intermedio' | 'avanzato';
  plan: WorkoutPlanDay[];
  library: ExerciseVariant[]; // bodyweight only
}

const initialState: WorkoutState = {
  level: 'principiante',
  plan: [],
  library: []
};

const workoutSlice = createSlice({
  name: 'workout',
  initialState,
  reducers: {
    setWorkoutLevel: (state, action: PayloadAction<WorkoutState['level']>) => { state.level = action.payload; },
    setWorkoutPlan: (state, action: PayloadAction<WorkoutPlanDay[]>) => { state.plan = action.payload; },
    setExerciseLibrary: (state, action: PayloadAction<ExerciseVariant[]>) => { state.library = action.payload; },
    resetWorkout: () => initialState
  }
});

export const { setWorkoutLevel, setWorkoutPlan, setExerciseLibrary, resetWorkout } = workoutSlice.actions;
export default workoutSlice.reducer;

