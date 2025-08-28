import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type FitnessGoal = 'definizione' | 'massa' | 'dimagrimento';

export interface UserProfile {
  id: string | null;
  name: string | null;
  age: number | null;
  heightCm: number | null;
  weightKg: number | null;
  fitnessLevel: 'beginner' | 'intermediate' | 'advanced';
  goal: FitnessGoal | null;
}

const initialState: UserProfile = {
  id: null,
  name: null,
  age: null,
  heightCm: null,
  weightKg: null,
  fitnessLevel: 'beginner',
  goal: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserProfile(state, action: PayloadAction<Partial<UserProfile>>) {
      Object.assign(state, action.payload);
    },
    resetUserProfile() {
      return initialState;
    },
  },
});

export const { setUserProfile, resetUserProfile } = userSlice.actions;
export default userSlice.reducer;

