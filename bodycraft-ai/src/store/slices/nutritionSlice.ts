import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface FoodEntry {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  timestamp: number;
}

export interface NutritionState {
  bmr: number | null;
  tdee: number | null;
  dailyTargetCalories: number | null;
  entries: FoodEntry[];
}

const initialState: NutritionState = {
  bmr: null,
  tdee: null,
  dailyTargetCalories: null,
  entries: [],
};

const nutritionSlice = createSlice({
  name: 'nutrition',
  initialState,
  reducers: {
    setNutritionMetrics(state, action: PayloadAction<Partial<NutritionState>>) {
      Object.assign(state, action.payload);
    },
    addFoodEntry(state, action: PayloadAction<FoodEntry>) {
      state.entries.unshift(action.payload);
    },
    clearNutrition(state) {
      state.entries = [];
      state.bmr = null;
      state.tdee = null;
      state.dailyTargetCalories = null;
    },
  },
});

export const { setNutritionMetrics, addFoodEntry, clearNutrition } = nutritionSlice.actions;
export default nutritionSlice.reducer;

