import { DailyNutrition, MealEntry, FoodItem, BodyScanResult } from '../types';

interface CalorieGoalParams {
  userId: string;
  bodyScans: BodyScanResult[];
  goals: string[];
}

interface MealPlanParams {
  userId: string;
  calorieGoal: number;
  dietaryRestrictions: string[];
}

export class NutritionService {
  private static foodDatabase: FoodItem[] = [];
  private static isInitialized = false;

  static async initialize(): Promise<void> {
    if (this.isInitialized) return;

    this.foodDatabase = await this.loadFoodDatabase();
    this.isInitialized = true;
  }

  private static async loadFoodDatabase(): Promise<FoodItem[]> {
    // In a real app, this would load from a comprehensive nutrition API
    return [
      // Proteins
      {
        id: 'chicken_breast',
        name: 'Chicken Breast (100g)',
        caloriesPerUnit: 165,
        unit: '100g',
        macros: { protein: 31, carbs: 0, fat: 3.6 },
        micronutrients: {
          'Vitamin B6': 0.5,
          'Niacin': 8.5,
          'Phosphorus': 196,
          'Selenium': 22.0
        }
      },
      {
        id: 'salmon',
        name: 'Salmon (100g)',
        caloriesPerUnit: 208,
        unit: '100g',
        macros: { protein: 22, carbs: 0, fat: 13 },
        micronutrients: {
          'Omega-3': 2.3,
          'Vitamin D': 360,
          'Vitamin B12': 3.2
        }
      },
      {
        id: 'eggs',
        name: 'Large Egg',
        caloriesPerUnit: 70,
        unit: '1 egg',
        macros: { protein: 6, carbs: 0.6, fat: 5 },
        micronutrients: {
          'Choline': 147,
          'Vitamin D': 20,
          'Folate': 22
        }
      },
      {
        id: 'greek_yogurt',
        name: 'Greek Yogurt (100g)',
        caloriesPerUnit: 59,
        unit: '100g',
        macros: { protein: 10, carbs: 3.6, fat: 0.4 },
        micronutrients: {
          'Calcium': 110,
          'Probiotics': 1,
          'Vitamin B12': 0.5
        }
      },

      // Carbohydrates
      {
        id: 'brown_rice',
        name: 'Brown Rice (100g cooked)',
        caloriesPerUnit: 112,
        unit: '100g',
        macros: { protein: 2.6, carbs: 23, fat: 0.9 },
        micronutrients: {
          'Magnesium': 44,
          'Phosphorus': 83,
          'Fiber': 1.8
        }
      },
      {
        id: 'quinoa',
        name: 'Quinoa (100g cooked)',
        caloriesPerUnit: 120,
        unit: '100g',
        macros: { protein: 4.4, carbs: 22, fat: 1.9 },
        micronutrients: {
          'Iron': 1.5,
          'Magnesium': 64,
          'Fiber': 2.8
        }
      },
      {
        id: 'sweet_potato',
        name: 'Sweet Potato (100g)',
        caloriesPerUnit: 86,
        unit: '100g',
        macros: { protein: 1.6, carbs: 20, fat: 0.1 },
        micronutrients: {
          'Vitamin A': 709,
          'Potassium': 337,
          'Fiber': 3.0
        }
      },
      {
        id: 'oats',
        name: 'Oats (100g dry)',
        caloriesPerUnit: 389,
        unit: '100g',
        macros: { protein: 16.9, carbs: 66, fat: 6.9 },
        micronutrients: {
          'Fiber': 10.6,
          'Iron': 4.7,
          'Magnesium': 177
        }
      },

      // Vegetables
      {
        id: 'broccoli',
        name: 'Broccoli (100g)',
        caloriesPerUnit: 25,
        unit: '100g',
        macros: { protein: 3, carbs: 5, fat: 0.4 },
        micronutrients: {
          'Vitamin C': 89,
          'Vitamin K': 102,
          'Folate': 63
        }
      },
      {
        id: 'spinach',
        name: 'Spinach (100g)',
        caloriesPerUnit: 23,
        unit: '100g',
        macros: { protein: 2.9, carbs: 3.6, fat: 0.4 },
        micronutrients: {
          'Iron': 2.7,
          'Vitamin K': 483,
          'Folate': 194
        }
      },
      {
        id: 'avocado',
        name: 'Avocado (100g)',
        caloriesPerUnit: 160,
        unit: '100g',
        macros: { protein: 2, carbs: 9, fat: 15 },
        micronutrients: {
          'Fiber': 6.7,
          'Potassium': 485,
          'Folate': 81
        }
      },

      // Fruits
      {
        id: 'banana',
        name: 'Banana (medium)',
        caloriesPerUnit: 105,
        unit: '1 banana',
        macros: { protein: 1.3, carbs: 27, fat: 0.4 },
        micronutrients: {
          'Potassium': 422,
          'Vitamin B6': 0.4,
          'Vitamin C': 10
        }
      },
      {
        id: 'apple',
        name: 'Apple (medium)',
        caloriesPerUnit: 95,
        unit: '1 apple',
        macros: { protein: 0.5, carbs: 25, fat: 0.3 },
        micronutrients: {
          'Fiber': 4.4,
          'Vitamin C': 14,
          'Potassium': 195
        }
      },
      {
        id: 'blueberries',
        name: 'Blueberries (100g)',
        caloriesPerUnit: 57,
        unit: '100g',
        macros: { protein: 0.7, carbs: 14, fat: 0.3 },
        micronutrients: {
          'Vitamin C': 9.7,
          'Vitamin K': 19,
          'Antioxidants': 1
        }
      },

      // Nuts and Seeds
      {
        id: 'almonds',
        name: 'Almonds (28g)',
        caloriesPerUnit: 161,
        unit: '28g',
        macros: { protein: 6, carbs: 6, fat: 14 },
        micronutrients: {
          'Vitamin E': 7.3,
          'Magnesium': 76,
          'Fiber': 3.5
        }
      },
      {
        id: 'chia_seeds',
        name: 'Chia Seeds (28g)',
        caloriesPerUnit: 137,
        unit: '28g',
        macros: { protein: 4.4, carbs: 12, fat: 8.6 },
        micronutrients: {
          'Fiber': 10.6,
          'Calcium': 177,
          'Omega-3': 4.9
        }
      },

      // Common Foods
      {
        id: 'pizza_slice',
        name: 'Pizza Slice (1 slice)',
        caloriesPerUnit: 285,
        unit: '1 slice',
        macros: { protein: 12, carbs: 36, fat: 10 },
      },
      {
        id: 'burger',
        name: 'Hamburger (1 burger)',
        caloriesPerUnit: 540,
        unit: '1 burger',
        macros: { protein: 25, carbs: 40, fat: 31 },
      },
      {
        id: 'pasta',
        name: 'Pasta (100g cooked)',
        caloriesPerUnit: 131,
        unit: '100g',
        macros: { protein: 5, carbs: 25, fat: 1.1 },
      },
    ];
  }

  // Meal Entry Management
  static async addMealEntry(mealEntry: Omit<MealEntry, 'id'>): Promise<MealEntry> {
    const entry: MealEntry = {
      ...mealEntry,
      id: `meal_${Date.now()}`,
    };

    // In a real app, save to Firebase
    console.log('Adding meal entry:', entry);
    return entry;
  }

  static async updateMealEntry(mealId: string, updates: Partial<MealEntry>): Promise<MealEntry> {
    // In a real app, update in Firebase
    console.log('Updating meal entry:', mealId, updates);
    return { id: mealId, ...updates } as MealEntry;
  }

  static async deleteMealEntry(mealId: string): Promise<void> {
    // In a real app, delete from Firebase
    console.log('Deleting meal entry:', mealId);
  }

  // Daily Nutrition Tracking
  static async getDailyNutrition(userId: string, date: Date): Promise<DailyNutrition> {
    // In a real app, fetch from Firebase
    // For now, return mock data
    return {
      date,
      userId,
      totalCalories: 1650,
      totalProtein: 98,
      totalCarbs: 180,
      totalFat: 55,
      meals: [],
      caloriesBurned: 320,
      netCalories: 1330,
    };
  }

  static async getNutritionHistory(
    userId: string,
    startDate: Date,
    endDate: Date
  ): Promise<DailyNutrition[]> {
    // In a real app, fetch from Firebase with date range
    return [];
  }

  // Food Database
  static async searchFoodItems(query: string): Promise<FoodItem[]> {
    await this.initialize();

    const searchTerms = query.toLowerCase().split(' ');
    return this.foodDatabase.filter(food =>
      searchTerms.some(term =>
        food.name.toLowerCase().includes(term)
      )
    );
  }

  static async getFoodItemById(foodId: string): Promise<FoodItem | null> {
    await this.initialize();
    return this.foodDatabase.find(food => food.id === foodId) || null;
  }

  // Calorie Goal Calculation
  static async calculatePersonalizedCalorieGoal(params: CalorieGoalParams): Promise<{
    calories: number;
    macros: { protein: number; carbs: number; fat: number };
  }> {
    const { bodyScans, goals } = params;

    let baseCalories = 2000; // Default
    let proteinPercentage = 0.25; // 25% protein
    let carbsPercentage = 0.45;   // 45% carbs
    let fatPercentage = 0.30;     // 30% fat

    if (bodyScans.length > 0) {
      const latestScan = bodyScans[0];
      
      // Use BMR from body scan as base
      baseCalories = latestScan.bmr;

      // Adjust based on goals
      if (goals.includes('weight_loss')) {
        baseCalories *= 0.85; // 15% deficit
        proteinPercentage = 0.35; // Higher protein for muscle preservation
        carbsPercentage = 0.35;
        fatPercentage = 0.30;
      } else if (goals.includes('muscle_gain')) {
        baseCalories *= 1.15; // 15% surplus
        proteinPercentage = 0.30; // Higher protein for muscle building
        carbsPercentage = 0.40;
        fatPercentage = 0.30;
      }

      // Adjust for body composition
      if (latestScan.muscleMassPercentage > 45) {
        // Higher muscle mass = higher calorie needs
        baseCalories *= 1.1;
      }
    }

    const proteinGrams = Math.round((baseCalories * proteinPercentage) / 4);
    const carbsGrams = Math.round((baseCalories * carbsPercentage) / 4);
    const fatGrams = Math.round((baseCalories * fatPercentage) / 9);

    return {
      calories: Math.round(baseCalories),
      macros: {
        protein: proteinGrams,
        carbs: carbsGrams,
        fat: fatGrams,
      },
    };
  }

  // Meal Planning
  static async generateMealPlan(params: MealPlanParams): Promise<{
    breakfast: FoodItem[];
    lunch: FoodItem[];
    dinner: FoodItem[];
    snacks: FoodItem[];
  }> {
    await this.initialize();

    const { calorieGoal, dietaryRestrictions } = params;
    
    // Filter foods based on dietary restrictions
    let availableFoods = this.foodDatabase.filter(food => {
      if (dietaryRestrictions.includes('vegetarian')) {
        return !['chicken_breast', 'salmon', 'burger'].includes(food.id);
      }
      if (dietaryRestrictions.includes('vegan')) {
        return !['chicken_breast', 'salmon', 'eggs', 'greek_yogurt', 'burger'].includes(food.id);
      }
      if (dietaryRestrictions.includes('gluten_free')) {
        return !['oats', 'pasta', 'pizza_slice'].includes(food.id);
      }
      return true;
    });

    // Simple meal plan generation (in a real app, this would be more sophisticated)
    const breakfast = availableFoods.filter(f => 
      ['eggs', 'oats', 'greek_yogurt', 'banana', 'blueberries'].includes(f.id)
    ).slice(0, 3);

    const lunch = availableFoods.filter(f => 
      ['chicken_breast', 'quinoa', 'broccoli', 'avocado', 'spinach'].includes(f.id)
    ).slice(0, 4);

    const dinner = availableFoods.filter(f => 
      ['salmon', 'sweet_potato', 'broccoli', 'spinach'].includes(f.id)
    ).slice(0, 3);

    const snacks = availableFoods.filter(f => 
      ['almonds', 'apple', 'chia_seeds', 'blueberries'].includes(f.id)
    ).slice(0, 2);

    return { breakfast, lunch, dinner, snacks };
  }

  // Nutrition Analysis
  static calculateMealNutrition(meals: MealEntry[]): {
    totalCalories: number;
    totalProtein: number;
    totalCarbs: number;
    totalFat: number;
    micronutrients: { [key: string]: number };
  } {
    let totalCalories = 0;
    let totalProtein = 0;
    let totalCarbs = 0;
    let totalFat = 0;
    const micronutrients: { [key: string]: number } = {};

    meals.forEach(meal => {
      const { foodItem, quantity } = meal;
      
      totalCalories += foodItem.caloriesPerUnit * quantity;
      totalProtein += foodItem.macros.protein * quantity;
      totalCarbs += foodItem.macros.carbs * quantity;
      totalFat += foodItem.macros.fat * quantity;

      // Aggregate micronutrients
      if (foodItem.micronutrients) {
        Object.entries(foodItem.micronutrients).forEach(([nutrient, value]) => {
          micronutrients[nutrient] = (micronutrients[nutrient] || 0) + (value * quantity);
        });
      }
    });

    return {
      totalCalories: Math.round(totalCalories),
      totalProtein: Math.round(totalProtein),
      totalCarbs: Math.round(totalCarbs),
      totalFat: Math.round(totalFat),
      micronutrients,
    };
  }

  // Calorie Burn Calculation
  static calculateCaloriesBurned(
    exerciseDuration: number, // minutes
    exerciseIntensity: 'low' | 'moderate' | 'high',
    bodyWeight: number, // kg
    muscleMass?: number // percentage
  ): number {
    // Base MET values for different intensities
    const metValues = {
      low: 3.0,      // Light activity
      moderate: 6.0, // Moderate activity
      high: 9.0,     // Vigorous activity
    };

    const met = metValues[exerciseIntensity];
    
    // Basic calorie calculation: MET × weight(kg) × time(hours)
    let caloriesBurned = met * bodyWeight * (exerciseDuration / 60);

    // Adjust for muscle mass if available
    if (muscleMass && muscleMass > 40) {
      // Higher muscle mass increases calorie burn
      caloriesBurned *= 1 + ((muscleMass - 40) / 100);
    }

    return Math.round(caloriesBurned);
  }

  // Body Composition Analysis for Nutrition
  static analyzeNutritionalNeeds(bodyScans: BodyScanResult[]): {
    recommendations: string[];
    focusNutrients: string[];
    mealTiming: string[];
  } {
    if (bodyScans.length === 0) {
      return {
        recommendations: ['Maintain a balanced diet with adequate protein'],
        focusNutrients: ['protein', 'fiber', 'vitamins'],
        mealTiming: ['Eat regular meals throughout the day'],
      };
    }

    const latestScan = bodyScans[0];
    const recommendations: string[] = [];
    const focusNutrients: string[] = [];
    const mealTiming: string[] = [];

    // Analyze muscle mass
    if (latestScan.muscleMassPercentage < 35) {
      recommendations.push('Increase protein intake to support muscle growth');
      recommendations.push('Consider post-workout protein consumption');
      focusNutrients.push('protein', 'leucine', 'creatine');
      mealTiming.push('Consume protein within 30 minutes after workout');
    }

    // Analyze body fat
    if (latestScan.bodyFatPercentage > 25) {
      recommendations.push('Create a moderate caloric deficit for fat loss');
      recommendations.push('Focus on whole foods and reduce processed foods');
      focusNutrients.push('fiber', 'protein', 'healthy fats');
      mealTiming.push('Consider intermittent fasting or smaller, frequent meals');
    }

    // Analyze metabolism
    if (latestScan.bmr < 1500) {
      recommendations.push('Focus on metabolism-boosting foods');
      recommendations.push('Ensure adequate caloric intake to avoid metabolic slowdown');
      focusNutrients.push('iron', 'B-vitamins', 'caffeine');
      mealTiming.push('Eat regular meals to maintain metabolic rate');
    }

    return { recommendations, focusNutrients, mealTiming };
  }

  // Water Intake Calculator
  static calculateWaterIntake(
    bodyWeight: number, // kg
    activityLevel: 'sedentary' | 'moderate' | 'active',
    climate: 'temperate' | 'hot' | 'cold' = 'temperate'
  ): number {
    // Base water need: 35ml per kg body weight
    let waterIntake = bodyWeight * 35;

    // Adjust for activity level
    const activityMultipliers = {
      sedentary: 1.0,
      moderate: 1.2,
      active: 1.4,
    };
    waterIntake *= activityMultipliers[activityLevel];

    // Adjust for climate
    const climateMultipliers = {
      temperate: 1.0,
      hot: 1.3,
      cold: 0.9,
    };
    waterIntake *= climateMultipliers[climate];

    return Math.round(waterIntake); // ml per day
  }

  // Supplement Recommendations
  static getSupplementRecommendations(
    bodyScans: BodyScanResult[],
    goals: string[],
    dietaryRestrictions: string[]
  ): {
    name: string;
    reason: string;
    dosage: string;
    timing: string;
  }[] {
    const supplements: {
      name: string;
      reason: string;
      dosage: string;
      timing: string;
    }[] = [];

    if (goals.includes('muscle_gain')) {
      supplements.push({
        name: 'Whey Protein',
        reason: 'Support muscle protein synthesis',
        dosage: '25-30g',
        timing: 'Post-workout or between meals',
      });

      supplements.push({
        name: 'Creatine Monohydrate',
        reason: 'Improve strength and power output',
        dosage: '3-5g',
        timing: 'Daily, timing flexible',
      });
    }

    if (goals.includes('weight_loss')) {
      supplements.push({
        name: 'Green Tea Extract',
        reason: 'Support metabolism and fat oxidation',
        dosage: '300-400mg',
        timing: 'Before meals',
      });
    }

    // General health supplements
    supplements.push({
      name: 'Vitamin D3',
      reason: 'Support bone health and immune function',
      dosage: '1000-2000 IU',
      timing: 'With fat-containing meal',
    });

    supplements.push({
      name: 'Omega-3',
      reason: 'Support heart and brain health',
      dosage: '1-2g EPA/DHA',
      timing: 'With meals',
    });

    return supplements;
  }
}