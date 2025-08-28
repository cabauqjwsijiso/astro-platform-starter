import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type FitnessGoal = 'definizione' | 'massa' | 'dimagrimento';

export interface UserProfile {
  id: string | null;
  displayName: string | null;
  fitnessLevel: 'principiante' | 'intermedio' | 'avanzato';
  goal: FitnessGoal;
  heightCm?: number;
  weightKg?: number;
  age?: number;
  gender?: 'male' | 'female' | 'other';
}

const initialState: UserProfile = {
  id: null,
  displayName: null,
  fitnessLevel: 'principiante',
  goal: 'definizione'
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserProfile: (_state, action: PayloadAction<UserProfile>) => action.payload,
    updateUser: (state, action: PayloadAction<Partial<UserProfile>>) => ({ ...state, ...action.payload }),
    resetUser: () => initialState
  }
});

export const { setUserProfile, updateUser, resetUser } = userSlice.actions;
export default userSlice.reducer;

