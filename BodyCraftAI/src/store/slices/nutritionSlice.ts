import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { DailyNutrition, MealEntry, FoodItem } from '../../types';
import { NutritionService } from '../../services/NutritionService';

interface NutritionState {
  dailyNutrition: DailyNutrition[];
  currentDayNutrition: DailyNutrition | null;
  foodDatabase: FoodItem[];
  isLoading: boolean;
  error: string | null;
  calorieGoal: number;
  macroGoals: {
    protein: number;
    carbs: number;
    fat: number;
  };
}

const initialState: NutritionState = {
  dailyNutrition: [],
  currentDayNutrition: null,
  foodDatabase: [],
  isLoading: false,
  error: null,
  calorieGoal: 2000,
  macroGoals: {
    protein: 150,
    carbs: 250,
    fat: 65,
  },
};

// Async thunks
export const addMealEntry = createAsyncThunk(
  'nutrition/addMeal',
  async (mealEntry: Omit<MealEntry, 'id'>) => {
    return await NutritionService.addMealEntry(mealEntry);
  }
);

export const updateMealEntry = createAsyncThunk(
  'nutrition/updateMeal',
  async ({ mealId, updates }: { mealId: string; updates: Partial<MealEntry> }) => {
    return await NutritionService.updateMealEntry(mealId, updates);
  }
);

export const deleteMealEntry = createAsyncThunk(
  'nutrition/deleteMeal',
  async (mealId: string) => {
    await NutritionService.deleteMealEntry(mealId);
    return mealId;
  }
);

export const fetchDailyNutrition = createAsyncThunk(
  'nutrition/fetchDaily',
  async ({ userId, date }: { userId: string; date: Date }) => {
    return await NutritionService.getDailyNutrition(userId, date);
  }
);

export const fetchNutritionHistory = createAsyncThunk(
  'nutrition/fetchHistory',
  async ({ userId, startDate, endDate }: {
    userId: string;
    startDate: Date;
    endDate: Date;
  }) => {
    return await NutritionService.getNutritionHistory(userId, startDate, endDate);
  }
);

export const searchFoodItems = createAsyncThunk(
  'nutrition/searchFood',
  async (query: string) => {
    return await NutritionService.searchFoodItems(query);
  }
);

export const calculateCalorieGoal = createAsyncThunk(
  'nutrition/calculateCalorieGoal',
  async ({ userId, bodyScans, goals }: {
    userId: string;
    bodyScans: any[];
    goals: string[];
  }) => {
    return await NutritionService.calculatePersonalizedCalorieGoal({
      userId,
      bodyScans,
      goals,
    });
  }
);

export const generateMealPlan = createAsyncThunk(
  'nutrition/generateMealPlan',
  async ({ userId, calorieGoal, dietaryRestrictions }: {
    userId: string;
    calorieGoal: number;
    dietaryRestrictions: string[];
  }) => {
    return await NutritionService.generateMealPlan({
      userId,
      calorieGoal,
      dietaryRestrictions,
    });
  }
);

const nutritionSlice = createSlice({
  name: 'nutrition',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setCalorieGoal: (state, action: PayloadAction<number>) => {
      state.calorieGoal = action.payload;
    },
    setMacroGoals: (state, action: PayloadAction<{
      protein: number;
      carbs: number;
      fat: number;
    }>) => {
      state.macroGoals = action.payload;
    },
    updateCurrentDayCalories: (state, action: PayloadAction<number>) => {
      if (state.currentDayNutrition) {
        state.currentDayNutrition.caloriesBurned += action.payload;
        state.currentDayNutrition.netCalories = 
          state.currentDayNutrition.totalCalories - state.currentDayNutrition.caloriesBurned;
      }
    },
    setCurrentDayNutrition: (state, action: PayloadAction<DailyNutrition>) => {
      state.currentDayNutrition = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Add meal entry
      .addCase(addMealEntry.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(addMealEntry.fulfilled, (state, action) => {
        state.isLoading = false;
        if (state.currentDayNutrition) {
          state.currentDayNutrition.meals.push(action.payload);
          // Recalculate totals
          const totals = state.currentDayNutrition.meals.reduce(
            (acc, meal) => ({
              calories: acc.calories + (meal.foodItem.caloriesPerUnit * meal.quantity),
              protein: acc.protein + (meal.foodItem.macros.protein * meal.quantity),
              carbs: acc.carbs + (meal.foodItem.macros.carbs * meal.quantity),
              fat: acc.fat + (meal.foodItem.macros.fat * meal.quantity),
            }),
            { calories: 0, protein: 0, carbs: 0, fat: 0 }
          );
          state.currentDayNutrition.totalCalories = totals.calories;
          state.currentDayNutrition.totalProtein = totals.protein;
          state.currentDayNutrition.totalCarbs = totals.carbs;
          state.currentDayNutrition.totalFat = totals.fat;
          state.currentDayNutrition.netCalories = 
            totals.calories - state.currentDayNutrition.caloriesBurned;
        }
      })
      .addCase(addMealEntry.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to add meal';
      })
      // Update meal entry
      .addCase(updateMealEntry.fulfilled, (state, action) => {
        if (state.currentDayNutrition) {
          const mealIndex = state.currentDayNutrition.meals.findIndex(
            meal => meal.id === action.payload.id
          );
          if (mealIndex !== -1) {
            state.currentDayNutrition.meals[mealIndex] = action.payload;
          }
        }
      })
      // Delete meal entry
      .addCase(deleteMealEntry.fulfilled, (state, action) => {
        if (state.currentDayNutrition) {
          state.currentDayNutrition.meals = state.currentDayNutrition.meals.filter(
            meal => meal.id !== action.payload
          );
        }
      })
      // Fetch daily nutrition
      .addCase(fetchDailyNutrition.fulfilled, (state, action) => {
        state.currentDayNutrition = action.payload;
      })
      // Fetch nutrition history
      .addCase(fetchNutritionHistory.fulfilled, (state, action) => {
        state.dailyNutrition = action.payload;
      })
      // Search food items
      .addCase(searchFoodItems.fulfilled, (state, action) => {
        state.foodDatabase = action.payload;
      })
      // Calculate calorie goal
      .addCase(calculateCalorieGoal.fulfilled, (state, action) => {
        state.calorieGoal = action.payload.calories;
        state.macroGoals = action.payload.macros;
      });
  },
});

export const {
  clearError,
  setCalorieGoal,
  setMacroGoals,
  updateCurrentDayCalories,
  setCurrentDayNutrition,
} = nutritionSlice.actions;

export default nutritionSlice.reducer;