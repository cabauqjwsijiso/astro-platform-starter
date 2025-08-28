// Helper functions for BodyCraft AI Application

import { BODY_FAT_RANGES, BMI_CATEGORIES, WORKOUT_INTENSITIES } from './constants';

// Date and Time Helpers
export const formatDate = (date: Date, format: 'short' | 'long' | 'time' = 'short'): string => {
  switch (format) {
    case 'short':
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
      });
    case 'long':
      return date.toLocaleDateString('en-US', { 
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    case 'time':
      return date.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
      });
    default:
      return date.toLocaleDateString();
  }
};

export const getTimeAgo = (date: Date): string => {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return formatDate(date);
};

export const getDaysBetween = (startDate: Date, endDate: Date): number => {
  const oneDay = 24 * 60 * 60 * 1000;
  return Math.round(Math.abs((endDate.getTime() - startDate.getTime()) / oneDay));
};

// Health and Fitness Calculations
export const calculateBMI = (weight: number, height: number): {
  bmi: number;
  category: string;
  color: string;
} => {
  const heightInMeters = height / 100;
  const bmi = weight / (heightInMeters * heightInMeters);
  
  let category = 'normal';
  let color = '#4CAF50';
  
  for (const [key, value] of Object.entries(BMI_CATEGORIES)) {
    if (bmi >= value.range[0] && bmi < value.range[1]) {
      category = value.label;
      color = value.color;
      break;
    }
  }
  
  return {
    bmi: Math.round(bmi * 10) / 10,
    category,
    color,
  };
};

export const calculateBMR = (
  weight: number, 
  height: number, 
  age: number, 
  gender: 'male' | 'female'
): number => {
  // Mifflin-St Jeor Equation
  const base = (10 * weight) + (6.25 * height) - (5 * age);
  return gender === 'male' ? base + 5 : base - 161;
};

export const calculateTDEE = (
  bmr: number, 
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active'
): number => {
  const multipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    very_active: 1.9,
  };
  
  return Math.round(bmr * multipliers[activityLevel]);
};

export const getBodyFatCategory = (
  bodyFatPercentage: number, 
  gender: 'male' | 'female'
): {
  category: string;
  color: string;
  isHealthy: boolean;
} => {
  const ranges = BODY_FAT_RANGES[gender];
  
  if (bodyFatPercentage <= ranges.essential[1]) {
    return { category: 'Essential', color: '#2196F3', isHealthy: false };
  } else if (bodyFatPercentage <= ranges.athlete[1]) {
    return { category: 'Athletic', color: '#4CAF50', isHealthy: true };
  } else if (bodyFatPercentage <= ranges.fitness[1]) {
    return { category: 'Fitness', color: '#8BC34A', isHealthy: true };
  } else if (bodyFatPercentage <= ranges.average[1]) {
    return { category: 'Average', color: '#FF9800', isHealthy: true };
  } else {
    return { category: 'High', color: '#F44336', isHealthy: false };
  }
};

export const calculateHeartRateZones = (age: number): {
  [key: string]: { min: number; max: number; label: string };
} => {
  const maxHR = 220 - age;
  
  return {
    resting: { min: 60, max: 100, label: 'Resting' },
    warmup: { min: Math.round(maxHR * 0.5), max: Math.round(maxHR * 0.6), label: 'Warm-up' },
    fatBurn: { min: Math.round(maxHR * 0.6), max: Math.round(maxHR * 0.7), label: 'Fat Burn' },
    cardio: { min: Math.round(maxHR * 0.7), max: Math.round(maxHR * 0.85), label: 'Cardio' },
    peak: { min: Math.round(maxHR * 0.85), max: maxHR, label: 'Peak' },
  };
};

// Nutrition Helpers
export const calculateMacroCalories = (protein: number, carbs: number, fat: number): number => {
  return (protein * 4) + (carbs * 4) + (fat * 9);
};

export const calculateMacroPercentages = (protein: number, carbs: number, fat: number): {
  protein: number;
  carbs: number;
  fat: number;
} => {
  const totalCalories = calculateMacroCalories(protein, carbs, fat);
  
  return {
    protein: Math.round(((protein * 4) / totalCalories) * 100),
    carbs: Math.round(((carbs * 4) / totalCalories) * 100),
    fat: Math.round(((fat * 9) / totalCalories) * 100),
  };
};

export const getWaterIntakeRecommendation = (
  weight: number,
  activityLevel: 'sedentary' | 'moderate' | 'active' = 'moderate'
): number => {
  const baseIntake = weight * 35; // ml per kg
  const multipliers = {
    sedentary: 1.0,
    moderate: 1.2,
    active: 1.4,
  };
  
  return Math.round(baseIntake * multipliers[activityLevel]);
};

// Workout Helpers
export const calculateCaloriesBurned = (
  met: number,
  weight: number,
  durationMinutes: number
): number => {
  return Math.round((met * weight * (durationMinutes / 60)) * 1.05);
};

export const getWorkoutIntensity = (heartRate: number, age: number): {
  intensity: string;
  zone: string;
  color: string;
} => {
  const maxHR = 220 - age;
  const percentage = (heartRate / maxHR) * 100;
  
  if (percentage < 50) {
    return { intensity: 'Very Light', zone: 'Recovery', color: '#4CAF50' };
  } else if (percentage < 60) {
    return { intensity: 'Light', zone: 'Fat Burn', color: '#8BC34A' };
  } else if (percentage < 70) {
    return { intensity: 'Moderate', zone: 'Aerobic', color: '#FF9800' };
  } else if (percentage < 85) {
    return { intensity: 'Vigorous', zone: 'Anaerobic', color: '#F44336' };
  } else {
    return { intensity: 'Maximum', zone: 'Neuromuscular', color: '#9C27B0' };
  }
};

export const formatDuration = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;
  
  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  } else if (minutes > 0) {
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  } else {
    return `0:${remainingSeconds.toString().padStart(2, '0')}`;
  }
};

// Progress Tracking Helpers
export const calculateProgressPercentage = (current: number, target: number): number => {
  return Math.min(Math.round((current / target) * 100), 100);
};

export const getTrendDirection = (
  values: number[], 
  threshold: number = 0.02
): 'increasing' | 'decreasing' | 'stable' => {
  if (values.length < 2) return 'stable';
  
  const first = values[0];
  const last = values[values.length - 1];
  const changePercentage = (last - first) / first;
  
  if (Math.abs(changePercentage) < threshold) return 'stable';
  return changePercentage > 0 ? 'increasing' : 'decreasing';
};

export const smoothData = (data: number[], windowSize: number = 3): number[] => {
  if (data.length <= windowSize) return data;
  
  const smoothed: number[] = [];
  const halfWindow = Math.floor(windowSize / 2);
  
  for (let i = 0; i < data.length; i++) {
    const start = Math.max(0, i - halfWindow);
    const end = Math.min(data.length, i + halfWindow + 1);
    const window = data.slice(start, end);
    const average = window.reduce((sum, val) => sum + val, 0) / window.length;
    smoothed.push(Math.round(average * 100) / 100);
  }
  
  return smoothed;
};

// Validation Helpers
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password: string): {
  isValid: boolean;
  errors: string[];
} => {
  const errors: string[] = [];
  
  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  }
  
  if (!/(?=.*[a-z])/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }
  
  if (!/(?=.*[A-Z])/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }
  
  if (!/(?=.*\d)/.test(password)) {
    errors.push('Password must contain at least one number');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
};

// String Helpers
export const capitalize = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength - 3) + '...';
};

export const formatNumber = (num: number, decimals: number = 1): string => {
  return Number(num.toFixed(decimals)).toString();
};

export const formatLargeNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
};

// Array Helpers
export const shuffleArray = <T>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export const groupBy = <T>(array: T[], keyFn: (item: T) => string): { [key: string]: T[] } => {
  return array.reduce((groups, item) => {
    const key = keyFn(item);
    if (!groups[key]) {
      groups[key] = [];
    }
    groups[key].push(item);
    return groups;
  }, {} as { [key: string]: T[] });
};

// Color Helpers
export const hexToRgba = (hex: string, alpha: number = 1): string => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

export const getContrastColor = (hexColor: string): string => {
  const r = parseInt(hexColor.slice(1, 3), 16);
  const g = parseInt(hexColor.slice(3, 5), 16);
  const b = parseInt(hexColor.slice(5, 7), 16);
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness > 128 ? '#000000' : '#FFFFFF';
};

// Device Helpers
export const isTablet = (screenWidth: number): boolean => {
  return screenWidth >= 768;
};

export const getResponsiveFontSize = (baseSize: number, screenWidth: number): number => {
  const scale = screenWidth / 375; // iPhone 6/7/8 width as base
  return Math.round(baseSize * Math.max(0.8, Math.min(1.2, scale)));
};

// Storage Helpers
export const safeJsonParse = <T>(jsonString: string, fallback: T): T => {
  try {
    return JSON.parse(jsonString);
  } catch {
    return fallback;
  }
};

// Debounce Helper
export const debounce = <T extends (...args: any[]) => void>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void => {
  let timeoutId: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};