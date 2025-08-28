import { User } from '../types';

// Mock implementation of Firebase Auth
// In a real app, this would use @react-native-firebase/auth

export class AuthService {
  private static currentUser: User | null = null;

  static async login(email: string, password: string): Promise<User> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Mock validation
    if (email === 'demo@bodycraft.ai' && password === 'demo123') {
      const user: User = {
        id: 'user_demo_123',
        email,
        name: 'Demo User',
        age: 28,
        height: 175, // cm
        weight: 70,  // kg
        fitnessLevel: 'intermediate',
        goals: [
          {
            id: 'goal_1',
            type: 'muscle_gain',
            targetDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000), // 90 days from now
            isActive: true,
          },
          {
            id: 'goal_2',
            type: 'definition',
            targetDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000), // 60 days from now
            isActive: true,
          }
        ],
        createdAt: new Date('2024-01-01'),
      };

      this.currentUser = user;
      return user;
    }

    throw new Error('Invalid credentials');
  }

  static async register(userData: Omit<User, 'id' | 'createdAt'>): Promise<User> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const user: User = {
      ...userData,
      id: `user_${Date.now()}`,
      createdAt: new Date(),
    };

    this.currentUser = user;
    return user;
  }

  static async updateProfile(updates: Partial<User>): Promise<User> {
    if (!this.currentUser) {
      throw new Error('No user logged in');
    }

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 800));

    this.currentUser = { ...this.currentUser, ...updates };
    return this.currentUser;
  }

  static async logout(): Promise<void> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    this.currentUser = null;
  }

  static async getCurrentUser(): Promise<User | null> {
    return this.currentUser;
  }

  static async resetPassword(email: string): Promise<void> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // In a real app, this would send a password reset email
    console.log('Password reset email sent to:', email);
  }

  static async changePassword(currentPassword: string, newPassword: string): Promise<void> {
    if (!this.currentUser) {
      throw new Error('No user logged in');
    }

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // In a real app, this would validate current password and update
    console.log('Password changed successfully');
  }

  static async deleteAccount(): Promise<void> {
    if (!this.currentUser) {
      throw new Error('No user logged in');
    }

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // In a real app, this would delete the user account and all associated data
    this.currentUser = null;
  }

  // Social login methods
  static async loginWithGoogle(): Promise<User> {
    // Simulate Google OAuth flow
    await new Promise(resolve => setTimeout(resolve, 2000));

    const user: User = {
      id: `google_user_${Date.now()}`,
      email: 'user@gmail.com',
      name: 'Google User',
      age: 30,
      height: 170,
      weight: 65,
      fitnessLevel: 'beginner',
      goals: [],
      createdAt: new Date(),
    };

    this.currentUser = user;
    return user;
  }

  static async loginWithApple(): Promise<User> {
    // Simulate Apple Sign-In flow
    await new Promise(resolve => setTimeout(resolve, 1800));

    const user: User = {
      id: `apple_user_${Date.now()}`,
      email: 'user@privaterelay.appleid.com',
      name: 'Apple User',
      age: 32,
      height: 168,
      weight: 62,
      fitnessLevel: 'intermediate',
      goals: [],
      createdAt: new Date(),
    };

    this.currentUser = user;
    return user;
  }

  // Profile completion check
  static isProfileComplete(user: User): boolean {
    return !!(
      user.name &&
      user.age &&
      user.height &&
      user.weight &&
      user.fitnessLevel
    );
  }

  // BMI calculation helper
  static calculateBMI(height: number, weight: number): {
    bmi: number;
    category: 'underweight' | 'normal' | 'overweight' | 'obese';
  } {
    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    
    let category: 'underweight' | 'normal' | 'overweight' | 'obese';
    
    if (bmi < 18.5) {
      category = 'underweight';
    } else if (bmi < 25) {
      category = 'normal';
    } else if (bmi < 30) {
      category = 'overweight';
    } else {
      category = 'obese';
    }

    return { bmi: Math.round(bmi * 10) / 10, category };
  }

  // Activity level assessment
  static assessActivityLevel(workoutFrequency: number): 'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active' | 'extremely_active' {
    if (workoutFrequency === 0) return 'sedentary';
    if (workoutFrequency <= 2) return 'lightly_active';
    if (workoutFrequency <= 4) return 'moderately_active';
    if (workoutFrequency <= 6) return 'very_active';
    return 'extremely_active';
  }
}