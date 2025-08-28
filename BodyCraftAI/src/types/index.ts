// Types for BodyCraft AI Application

export interface User {
  id: string;
  email: string;
  name: string;
  age: number;
  height: number; // cm
  weight: number; // kg
  fitnessLevel: 'beginner' | 'intermediate' | 'advanced';
  goals: FitnessGoal[];
  createdAt: Date;
}

export interface FitnessGoal {
  id: string;
  type: 'muscle_gain' | 'weight_loss' | 'definition' | 'endurance';
  targetDate: Date;
  isActive: boolean;
}

export interface BodyScanResult {
  id: string;
  userId: string;
  timestamp: Date;
  muscleMassPercentage: number;
  bodyFatPercentage: number;
  bodyFatDistribution: BodyFatDistribution;
  muscleWeaknesses: MuscleWeakness[];
  bodyAsymmetries: BodyAsymmetry[];
  bmr: number; // Basal Metabolic Rate
}

export interface BodyFatDistribution {
  arms: number;
  chest: number;
  abdomen: number;
  thighs: number;
  calves: number;
}

export interface MuscleWeakness {
  muscleGroup: string;
  weaknessLevel: 'mild' | 'moderate' | 'severe';
  recommendations: string[];
}

export interface BodyAsymmetry {
  area: string;
  severity: 'mild' | 'moderate' | 'severe';
  description: string;
}

export interface Exercise {
  id: string;
  name: string;
  category: ExerciseCategory;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  targetMuscles: string[];
  instructions: string[];
  duration: number; // seconds
  reps?: number;
  sets?: number;
  restTime: number; // seconds
  caloriesBurnedPerMinute: number;
  videoUrl?: string;
  animationData?: any;
}

export type ExerciseCategory = 
  | 'push_ups'
  | 'squats' 
  | 'lunges'
  | 'planks'
  | 'burpees'
  | 'mountain_climbers'
  | 'jumping_jacks'
  | 'crunches'
  | 'pull_ups'
  | 'dips';

export interface Workout {
  id: string;
  userId: string;
  name: string;
  exercises: WorkoutExercise[];
  totalDuration: number; // minutes
  estimatedCaloriesBurned: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  targetAreas: string[];
  createdAt: Date;
}

export interface WorkoutExercise {
  exercise: Exercise;
  sets: number;
  reps: number;
  restTime: number;
  completed?: boolean;
  actualReps?: number[];
}

export interface WorkoutSession {
  id: string;
  workoutId: string;
  userId: string;
  startTime: Date;
  endTime?: Date;
  exercisesCompleted: WorkoutExerciseResult[];
  totalCaloriesBurned: number;
  averageHeartRate?: number;
}

export interface WorkoutExerciseResult {
  exerciseId: string;
  setsCompleted: number;
  repsCompleted: number[];
  duration: number;
  caloriesBurned: number;
  formScore?: number; // 0-100
}

export interface FoodItem {
  id: string;
  name: string;
  caloriesPerUnit: number;
  unit: string;
  macros: {
    protein: number;
    carbs: number;
    fat: number;
  };
  micronutrients?: {
    [key: string]: number;
  };
}

export interface MealEntry {
  id: string;
  userId: string;
  foodItem: FoodItem;
  quantity: number;
  timestamp: Date;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
}

export interface DailyNutrition {
  date: Date;
  userId: string;
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
  meals: MealEntry[];
  caloriesBurned: number;
  netCalories: number;
}

export interface ProgressData {
  userId: string;
  date: Date;
  weight?: number;
  bodyFatPercentage?: number;
  muscleMassPercentage?: number;
  measurements?: BodyMeasurements;
  photos?: string[];
}

export interface BodyMeasurements {
  chest: number;
  waist: number;
  hips: number;
  biceps: number;
  thighs: number;
}

export interface ChatMessage {
  id: string;
  userId: string;
  message: string;
  response: string;
  timestamp: Date;
  category: 'nutrition' | 'workout' | 'general' | 'motivation';
}

export interface AppState {
  user: User | null;
  bodyScans: BodyScanResult[];
  workouts: Workout[];
  currentWorkout: WorkoutSession | null;
  nutrition: DailyNutrition[];
  progress: ProgressData[];
  chatHistory: ChatMessage[];
  isLoading: boolean;
  error: string | null;
}

// Camera and ML types
export interface CameraFrame {
  width: number;
  height: number;
  data: Uint8Array;
}

export interface BodyPose {
  keypoints: Keypoint[];
  score: number;
}

export interface Keypoint {
  x: number;
  y: number;
  score: number;
  name: string;
}

export interface MLModelResult {
  poses: BodyPose[];
  bodyComposition?: {
    muscleMass: number;
    bodyFat: number;
  };
}