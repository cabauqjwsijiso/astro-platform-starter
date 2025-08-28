import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface FoodEntry {
  id: string;
  name: string;
  calories: number;
  protein?: number;
  carbs?: number;
  fat?: number;
  time: number;
}

export interface NutritionState {
  bmr: number | null;
  dailyTargetKcal: number | null;
  entries: FoodEntry[];
  burnedKcalToday: number;
}

const initialState: NutritionState = {
  bmr: null,
  dailyTargetKcal: null,
  entries: [],
  burnedKcalToday: 0
};

const nutritionSlice = createSlice({
  name: 'nutrition',
  initialState,
  reducers: {
    setBmr: (state, action: PayloadAction<number | null>) => { state.bmr = action.payload; },
    setDailyTarget: (state, action: PayloadAction<number | null>) => { state.dailyTargetKcal = action.payload; },
    addFoodEntry: (state, action: PayloadAction<FoodEntry>) => { state.entries.push(action.payload); },
    removeFoodEntry: (state, action: PayloadAction<string>) => { state.entries = state.entries.filter(e => e.id !== action.payload); },
    setBurnedKcalToday: (state, action: PayloadAction<number>) => { state.burnedKcalToday = action.payload; },
    resetNutrition: () => initialState
  }
});

export const { setBmr, setDailyTarget, addFoodEntry, removeFoodEntry, setBurnedKcalToday, resetNutrition } = nutritionSlice.actions;
export default nutritionSlice.reducer;

