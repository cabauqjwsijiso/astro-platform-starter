// Constants for BodyCraft AI Application

export const APP_CONFIG = {
  name: 'BodyCraft AI',
  version: '1.0.0',
  description: 'AI-powered fitness companion',
};

export const API_ENDPOINTS = {
  // In a real app, these would be actual API endpoints
  auth: 'https://api.bodycraft.ai/auth',
  bodyScans: 'https://api.bodycraft.ai/scans',
  workouts: 'https://api.bodycraft.ai/workouts',
  nutrition: 'https://api.bodycraft.ai/nutrition',
  chat: 'https://api.bodycraft.ai/chat',
  progress: 'https://api.bodycraft.ai/progress',
};

export const FIREBASE_CONFIG = {
  // Replace with your actual Firebase config
  apiKey: 'your-api-key',
  authDomain: 'bodycraft-ai.firebaseapp.com',
  projectId: 'bodycraft-ai',
  storageBucket: 'bodycraft-ai.appspot.com',
  messagingSenderId: '123456789',
  appId: 'your-app-id',
};

export const ML_MODELS = {
  posenet: {
    url: 'https://tfhub.dev/google/tfjs-model/movenet/singlepose/lightning/4',
    inputSize: 192,
    scoreThreshold: 0.5,
  },
  bodyComposition: {
    url: 'https://storage.bodycraft.ai/models/body-composition-v1.json',
    inputFeatures: 34,
    outputClasses: 2,
  },
};

export const EXERCISE_CATEGORIES = {
  push_ups: 'Push-ups',
  squats: 'Squats',
  lunges: 'Lunges',
  planks: 'Planks',
  burpees: 'Burpees',
  mountain_climbers: 'Mountain Climbers',
  jumping_jacks: 'Jumping Jacks',
  crunches: 'Crunches',
  pull_ups: 'Pull-ups',
  dips: 'Dips',
} as const;

export const FITNESS_LEVELS = {
  beginner: {
    label: 'Beginner',
    description: 'New to fitness',
    multiplier: 0.7,
  },
  intermediate: {
    label: 'Intermediate',
    description: 'Regular exercise',
    multiplier: 1.0,
  },
  advanced: {
    label: 'Advanced',
    description: 'Experienced athlete',
    multiplier: 1.3,
  },
} as const;

export const NUTRITION_GOALS = {
  weight_loss: {
    calorieMultiplier: 0.85,
    proteinPercentage: 0.35,
    carbsPercentage: 0.35,
    fatPercentage: 0.30,
  },
  muscle_gain: {
    calorieMultiplier: 1.15,
    proteinPercentage: 0.30,
    carbsPercentage: 0.40,
    fatPercentage: 0.30,
  },
  maintenance: {
    calorieMultiplier: 1.0,
    proteinPercentage: 0.25,
    carbsPercentage: 0.45,
    fatPercentage: 0.30,
  },
  definition: {
    calorieMultiplier: 0.90,
    proteinPercentage: 0.35,
    carbsPercentage: 0.35,
    fatPercentage: 0.30,
  },
} as const;

export const BODY_MEASUREMENTS = {
  chest: 'Chest',
  waist: 'Waist',
  hips: 'Hips',
  biceps: 'Biceps',
  thighs: 'Thighs',
} as const;

export const CHAT_CATEGORIES = {
  general: {
    label: 'General',
    icon: '💬',
    color: '#667eea',
  },
  workout: {
    label: 'Workout',
    icon: '💪',
    color: '#4CAF50',
  },
  nutrition: {
    label: 'Nutrition',
    icon: '🍎',
    color: '#FF9800',
  },
  motivation: {
    label: 'Motivation',
    icon: '🔥',
    color: '#E91E63',
  },
} as const;

export const ACHIEVEMENT_TYPES = {
  first_scan: {
    title: 'First Scan',
    description: 'Completed your first body scan',
    icon: '📸',
    points: 10,
  },
  workout_streak_7: {
    title: '7-Day Streak',
    description: 'Completed workouts for 7 days in a row',
    icon: '🔥',
    points: 50,
  },
  workout_streak_30: {
    title: '30-Day Streak',
    description: 'Completed workouts for 30 days in a row',
    icon: '🏆',
    points: 200,
  },
  weight_goal: {
    title: 'Weight Goal Achieved',
    description: 'Reached your target weight',
    icon: '🎯',
    points: 100,
  },
  muscle_gain: {
    title: 'Muscle Builder',
    description: 'Increased muscle mass by 2%',
    icon: '💪',
    points: 75,
  },
  nutrition_streak: {
    title: 'Nutrition Tracker',
    description: 'Logged meals for 14 days straight',
    icon: '📊',
    points: 40,
  },
} as const;

export const COLORS = {
  primary: '#667eea',
  secondary: '#764ba2',
  accent: '#4CAF50',
  warning: '#FF9800',
  error: '#F44336',
  success: '#4CAF50',
  info: '#2196F3',
  
  // Gradient colors
  gradients: {
    primary: ['#667eea', '#764ba2'],
    success: ['#4CAF50', '#45A049'],
    warning: ['#FF9800', '#F57C00'],
    info: ['#2196F3', '#1976D2'],
    accent: ['#4ECDC4', '#44A08D'],
  },
  
  // Text colors
  text: {
    primary: '#333333',
    secondary: '#6C757D',
    light: '#FFFFFF',
    muted: '#999999',
  },
  
  // Background colors
  background: {
    primary: '#F8F9FA',
    secondary: '#FFFFFF',
    dark: '#1A1A1A',
    overlay: 'rgba(0, 0, 0, 0.5)',
  },
  
  // Chart colors
  charts: {
    protein: '#FF6B6B',
    carbs: '#4ECDC4',
    fat: '#45B7D1',
    calories: '#4CAF50',
    weight: '#667eea',
    muscle: '#FF9800',
    bodyFat: '#F44336',
  },
} as const;

export const DIMENSIONS = {
  screenPadding: 20,
  cardPadding: 15,
  borderRadius: {
    small: 8,
    medium: 15,
    large: 20,
    round: 25,
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
} as const;

export const TYPOGRAPHY = {
  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 28,
    huge: 36,
  },
  fontWeight: {
    light: '300',
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    heavy: '800',
  },
} as const;

export const ANIMATION_DURATIONS = {
  fast: 200,
  normal: 300,
  slow: 500,
  verySlow: 1000,
} as const;

export const STORAGE_KEYS = {
  user: '@bodycraft_user',
  settings: '@bodycraft_settings',
  workouts: '@bodycraft_workouts',
  nutrition: '@bodycraft_nutrition',
  progress: '@bodycraft_progress',
  onboarding: '@bodycraft_onboarding',
} as const;

export const PERMISSIONS = {
  camera: 'camera',
  microphone: 'microphone',
  location: 'location',
  notifications: 'notifications',
  healthData: 'healthData',
} as const;

export const WORKOUT_INTENSITIES = {
  low: {
    label: 'Low',
    heartRateZone: [50, 60],
    met: 3.0,
    color: '#4CAF50',
  },
  moderate: {
    label: 'Moderate',
    heartRateZone: [60, 70],
    met: 6.0,
    color: '#FF9800',
  },
  high: {
    label: 'High',
    heartRateZone: [70, 85],
    met: 9.0,
    color: '#F44336',
  },
  maximum: {
    label: 'Maximum',
    heartRateZone: [85, 95],
    met: 12.0,
    color: '#9C27B0',
  },
} as const;

export const BMI_CATEGORIES = {
  underweight: {
    range: [0, 18.5],
    label: 'Underweight',
    color: '#2196F3',
  },
  normal: {
    range: [18.5, 25],
    label: 'Normal',
    color: '#4CAF50',
  },
  overweight: {
    range: [25, 30],
    label: 'Overweight',
    color: '#FF9800',
  },
  obese: {
    range: [30, 100],
    label: 'Obese',
    color: '#F44336',
  },
} as const;

export const BODY_FAT_RANGES = {
  male: {
    essential: [2, 5],
    athlete: [6, 13],
    fitness: [14, 17],
    average: [18, 24],
    obese: [25, 100],
  },
  female: {
    essential: [10, 13],
    athlete: [14, 20],
    fitness: [21, 24],
    average: [25, 31],
    obese: [32, 100],
  },
} as const;

export const DEFAULT_SETTINGS = {
  units: {
    weight: 'kg', // or 'lbs'
    height: 'cm', // or 'ft'
    distance: 'km', // or 'miles'
    temperature: 'celsius', // or 'fahrenheit'
  },
  notifications: {
    workoutReminders: true,
    mealReminders: true,
    progressUpdates: true,
    achievements: true,
  },
  privacy: {
    shareData: false,
    analytics: true,
    crashReporting: true,
  },
  display: {
    theme: 'light', // or 'dark' or 'auto'
    language: 'en', // or 'it', 'es', 'fr', etc.
  },
} as const;