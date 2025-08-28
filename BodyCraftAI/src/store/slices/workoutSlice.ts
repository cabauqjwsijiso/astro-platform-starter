import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Workout, WorkoutSession, Exercise, WorkoutExercise } from '../../types';
import { WorkoutService } from '../../services/WorkoutService';

interface WorkoutState {
  workouts: Workout[];
  currentWorkout: WorkoutSession | null;
  exercises: Exercise[];
  generatedWorkout: Workout | null;
  isGenerating: boolean;
  isLoading: boolean;
  error: string | null;
  workoutHistory: WorkoutSession[];
}

const initialState: WorkoutState = {
  workouts: [],
  currentWorkout: null,
  exercises: [],
  generatedWorkout: null,
  isGenerating: false,
  isLoading: false,
  error: null,
  workoutHistory: [],
};

// Async thunks
export const generateWorkout = createAsyncThunk(
  'workout/generate',
  async ({
    userId,
    bodyScans,
    fitnessLevel,
    goals,
    duration,
  }: {
    userId: string;
    bodyScans: any[];
    fitnessLevel: string;
    goals: string[];
    duration: number;
  }) => {
    return await WorkoutService.generatePersonalizedWorkout({
      userId,
      bodyScans,
      fitnessLevel,
      goals,
      duration,
    });
  }
);

export const startWorkoutSession = createAsyncThunk(
  'workout/startSession',
  async ({ workoutId, userId }: { workoutId: string; userId: string }) => {
    return await WorkoutService.startWorkoutSession(workoutId, userId);
  }
);

export const completeExercise = createAsyncThunk(
  'workout/completeExercise',
  async ({
    sessionId,
    exerciseId,
    repsCompleted,
    duration,
    formScore,
  }: {
    sessionId: string;
    exerciseId: string;
    repsCompleted: number[];
    duration: number;
    formScore?: number;
  }) => {
    return await WorkoutService.completeExercise({
      sessionId,
      exerciseId,
      repsCompleted,
      duration,
      formScore,
    });
  }
);

export const finishWorkoutSession = createAsyncThunk(
  'workout/finishSession',
  async (sessionId: string) => {
    return await WorkoutService.finishWorkoutSession(sessionId);
  }
);

export const fetchUserWorkouts = createAsyncThunk(
  'workout/fetchUserWorkouts',
  async (userId: string) => {
    return await WorkoutService.getUserWorkouts(userId);
  }
);

export const fetchWorkoutHistory = createAsyncThunk(
  'workout/fetchHistory',
  async (userId: string) => {
    return await WorkoutService.getWorkoutHistory(userId);
  }
);

export const loadExerciseDatabase = createAsyncThunk(
  'workout/loadExercises',
  async () => {
    return await WorkoutService.getExerciseDatabase();
  }
);

const workoutSlice = createSlice({
  name: 'workout',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setCurrentWorkout: (state, action: PayloadAction<WorkoutSession>) => {
      state.currentWorkout = action.payload;
    },
    updateExerciseProgress: (state, action: PayloadAction<{
      exerciseId: string;
      sets: number;
      reps: number[];
    }>) => {
      if (state.currentWorkout) {
        const exercise = state.currentWorkout.exercisesCompleted.find(
          ex => ex.exerciseId === action.payload.exerciseId
        );
        if (exercise) {
          exercise.setsCompleted = action.payload.sets;
          exercise.repsCompleted = action.payload.reps;
        }
      }
    },
    pauseWorkout: (state) => {
      // Implement pause logic
    },
    resumeWorkout: (state) => {
      // Implement resume logic
    },
    resetWorkoutGeneration: (state) => {
      state.generatedWorkout = null;
      state.isGenerating = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Generate workout
      .addCase(generateWorkout.pending, (state) => {
        state.isGenerating = true;
        state.error = null;
      })
      .addCase(generateWorkout.fulfilled, (state, action) => {
        state.isGenerating = false;
        state.generatedWorkout = action.payload;
      })
      .addCase(generateWorkout.rejected, (state, action) => {
        state.isGenerating = false;
        state.error = action.error.message || 'Failed to generate workout';
      })
      // Start workout session
      .addCase(startWorkoutSession.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(startWorkoutSession.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentWorkout = action.payload;
      })
      .addCase(startWorkoutSession.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to start workout';
      })
      // Complete exercise
      .addCase(completeExercise.fulfilled, (state, action) => {
        if (state.currentWorkout) {
          const exerciseIndex = state.currentWorkout.exercisesCompleted.findIndex(
            ex => ex.exerciseId === action.payload.exerciseId
          );
          if (exerciseIndex !== -1) {
            state.currentWorkout.exercisesCompleted[exerciseIndex] = action.payload;
          } else {
            state.currentWorkout.exercisesCompleted.push(action.payload);
          }
        }
      })
      // Finish workout session
      .addCase(finishWorkoutSession.fulfilled, (state, action) => {
        state.currentWorkout = null;
        state.workoutHistory.push(action.payload);
      })
      // Fetch user workouts
      .addCase(fetchUserWorkouts.fulfilled, (state, action) => {
        state.workouts = action.payload;
      })
      // Fetch workout history
      .addCase(fetchWorkoutHistory.fulfilled, (state, action) => {
        state.workoutHistory = action.payload;
      })
      // Load exercise database
      .addCase(loadExerciseDatabase.fulfilled, (state, action) => {
        state.exercises = action.payload;
      });
  },
});

export const {
  clearError,
  setCurrentWorkout,
  updateExerciseProgress,
  pauseWorkout,
  resumeWorkout,
  resetWorkoutGeneration,
} = workoutSlice.actions;

export default workoutSlice.reducer;