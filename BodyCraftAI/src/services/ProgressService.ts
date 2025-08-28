import { ProgressData, BodyMeasurements } from '../types';

interface Achievement {
  id: string;
  title: string;
  description: string;
  dateEarned: Date;
  icon: string;
  category: 'weight' | 'muscle' | 'workout' | 'consistency';
}

export class ProgressService {
  // Progress data management
  static async addProgressEntry(progressData: ProgressData): Promise<ProgressData> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 800));

    // In a real app, this would save to Firebase
    console.log('Adding progress entry:', progressData);
    return progressData;
  }

  static async updateProgressEntry(date: Date, updates: Partial<ProgressData>): Promise<ProgressData> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 600));

    // In a real app, this would update in Firebase
    const updatedEntry: ProgressData = {
      userId: updates.userId || 'current_user',
      date,
      ...updates,
    };

    console.log('Updating progress entry:', updatedEntry);
    return updatedEntry;
  }

  static async getProgressHistory(
    userId: string,
    startDate: Date,
    endDate: Date
  ): Promise<ProgressData[]> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Mock progress data for demonstration
    const mockData: ProgressData[] = [];
    const daysDiff = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
    
    for (let i = 0; i < Math.min(daysDiff, 30); i += 3) {
      const date = new Date(startDate);
      date.setDate(date.getDate() + i);
      
      mockData.push({
        userId,
        date,
        weight: 70 + Math.random() * 2 - 1, // Slight weight fluctuation
        bodyFatPercentage: 15 + Math.random() * 2,
        muscleMassPercentage: 42 + Math.random() * 3,
        measurements: {
          chest: 95 + Math.random() * 2,
          waist: 80 + Math.random() * 1.5,
          hips: 92 + Math.random() * 2,
          biceps: 35 + Math.random() * 1,
          thighs: 55 + Math.random() * 2,
        },
        photos: [],
      });
    }

    return mockData.reverse(); // Most recent first
  }

  // Photo management
  static async uploadProgressPhoto(
    userId: string,
    photoUri: string,
    date: Date
  ): Promise<string> {
    // Simulate photo upload delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // In a real app, this would upload to Firebase Storage
    const photoUrl = `https://storage.example.com/progress/${userId}/${date.getTime()}.jpg`;
    
    console.log('Uploaded progress photo:', photoUrl);
    return photoUrl;
  }

  static async deleteProgressPhoto(photoUrl: string): Promise<void> {
    // Simulate deletion delay
    await new Promise(resolve => setTimeout(resolve, 500));

    console.log('Deleted progress photo:', photoUrl);
  }

  // Trend analysis
  static async calculateTrends(
    userId: string,
    metric: 'weight' | 'bodyFat' | 'muscle',
    period: 'week' | 'month' | '3months' | '6months'
  ): Promise<{
    trend: 'increasing' | 'decreasing' | 'stable';
    changeAmount: number;
    changePercentage: number;
    dataPoints: { date: Date; value: number }[];
  }> {
    // Simulate calculation delay
    await new Promise(resolve => setTimeout(resolve, 800));

    // Mock trend calculation
    const dataPoints = [];
    const periodDays = {
      week: 7,
      month: 30,
      '3months': 90,
      '6months': 180,
    }[period];

    let baseValue = 70; // Default weight
    if (metric === 'bodyFat') baseValue = 15;
    if (metric === 'muscle') baseValue = 42;

    for (let i = 0; i < periodDays; i += Math.ceil(periodDays / 10)) {
      const date = new Date();
      date.setDate(date.getDate() - (periodDays - i));
      
      const variation = (Math.random() - 0.5) * 2;
      const value = baseValue + variation;
      
      dataPoints.push({ date, value });
    }

    const firstValue = dataPoints[0].value;
    const lastValue = dataPoints[dataPoints.length - 1].value;
    const changeAmount = lastValue - firstValue;
    const changePercentage = (changeAmount / firstValue) * 100;

    let trend: 'increasing' | 'decreasing' | 'stable';
    if (Math.abs(changePercentage) < 2) {
      trend = 'stable';
    } else if (changeAmount > 0) {
      trend = 'increasing';
    } else {
      trend = 'decreasing';
    }

    return {
      trend,
      changeAmount: Math.round(changeAmount * 100) / 100,
      changePercentage: Math.round(changePercentage * 100) / 100,
      dataPoints,
    };
  }

  // Achievement system
  static async checkForNewAchievements(userId: string): Promise<Achievement[]> {
    // Simulate achievement check delay
    await new Promise(resolve => setTimeout(resolve, 600));

    // Mock achievement detection
    const newAchievements: Achievement[] = [];

    // Random achievement for demo
    if (Math.random() > 0.7) {
      newAchievements.push({
        id: `achievement_${Date.now()}`,
        title: 'Consistency Champion',
        description: 'Completed 7 workouts in a row!',
        dateEarned: new Date(),
        icon: '🏆',
        category: 'consistency',
      });
    }

    return newAchievements;
  }

  static async getUserAchievements(userId: string): Promise<Achievement[]> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Mock achievements
    return [
      {
        id: 'ach_1',
        title: 'First Scan',
        description: 'Completed your first body scan',
        dateEarned: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        icon: '📸',
        category: 'workout',
      },
      {
        id: 'ach_2',
        title: 'Workout Warrior',
        description: 'Completed 10 workouts',
        dateEarned: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        icon: '💪',
        category: 'workout',
      },
    ];
  }

  // Progress reports
  static async generateProgressReport(
    userId: string,
    period: 'week' | 'month' | '3months'
  ): Promise<{
    summary: string;
    highlights: string[];
    recommendations: string[];
    nextGoals: string[];
  }> {
    // Simulate report generation delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const reports = {
      week: {
        summary: "Great week! You've maintained consistency with your workouts and nutrition tracking.",
        highlights: [
          "Completed 4 out of 5 planned workouts",
          "Maintained calorie goals 6 out of 7 days",
          "Lost 0.3kg this week"
        ],
        recommendations: [
          "Try to increase protein intake by 10-15g daily",
          "Add one more rest day to prevent overtraining",
          "Focus on compound movements in your next workout"
        ],
        nextGoals: [
          "Complete 5 workouts next week",
          "Try a new exercise variation",
          "Improve sleep quality to 7+ hours"
        ]
      },
      month: {
        summary: "Excellent progress this month! Your consistency is paying off with measurable improvements.",
        highlights: [
          "Completed 16 out of 20 planned workouts",
          "Increased muscle mass by 0.8%",
          "Reduced body fat by 1.2%"
        ],
        recommendations: [
          "Consider progressive overload in your workouts",
          "Add more variety to your meal planning",
          "Track your measurements weekly for better progress monitoring"
        ],
        nextGoals: [
          "Achieve 85% workout completion rate",
          "Try advanced exercise variations",
          "Set a specific strength goal"
        ]
      },
      '3months': {
        summary: "Outstanding transformation over the past 3 months! You've built sustainable habits.",
        highlights: [
          "Lost 3.2kg of fat while gaining 1.8kg of muscle",
          "Improved overall fitness level significantly",
          "Maintained 80% consistency with nutrition goals"
        ],
        recommendations: [
          "Consider setting new, more challenging goals",
          "Experiment with different workout styles",
          "Focus on maintenance and long-term sustainability"
        ],
        nextGoals: [
          "Set a performance-based goal (e.g., 50 push-ups)",
          "Try a fitness challenge or competition",
          "Become a mentor to someone starting their journey"
        ]
      }
    };

    return reports[period];
  }

  // Body measurements analysis
  static analyzeBodyMeasurements(
    current: BodyMeasurements,
    previous?: BodyMeasurements
  ): {
    changes: { [key in keyof BodyMeasurements]: number };
    insights: string[];
  } {
    const changes = {} as { [key in keyof BodyMeasurements]: number };
    const insights: string[] = [];

    if (previous) {
      (Object.keys(current) as Array<keyof BodyMeasurements>).forEach(key => {
        changes[key] = current[key] - previous[key];
      });

      // Generate insights based on changes
      if (changes.waist < -1) {
        insights.push("Great progress on waist reduction! Your core workouts are paying off.");
      }
      if (changes.chest > 0.5) {
        insights.push("Nice chest development! Your upper body training is effective.");
      }
      if (changes.biceps > 0.3) {
        insights.push("Your arm training is showing results with bicep growth.");
      }
      if (changes.thighs > 0.5) {
        insights.push("Strong leg development! Your lower body workouts are working.");
      }
    } else {
      insights.push("This is your baseline measurement. Keep tracking to see your progress!");
    }

    return { changes, insights };
  }

  // Goal setting helpers
  static suggestGoals(
    currentData: ProgressData,
    userGoals: string[]
  ): {
    shortTerm: string[];
    longTerm: string[];
  } {
    const shortTerm: string[] = [];
    const longTerm: string[] = [];

    if (userGoals.includes('weight_loss')) {
      shortTerm.push("Lose 0.5kg this month");
      longTerm.push("Reach target weight in 6 months");
    }

    if (userGoals.includes('muscle_gain')) {
      shortTerm.push("Increase chest measurement by 1cm");
      longTerm.push("Gain 2kg of lean muscle mass");
    }

    if (userGoals.includes('definition')) {
      shortTerm.push("Reduce body fat by 1%");
      longTerm.push("Achieve visible abs definition");
    }

    // Default goals if none specified
    if (shortTerm.length === 0) {
      shortTerm.push("Take progress photos weekly");
      shortTerm.push("Track measurements bi-weekly");
    }

    if (longTerm.length === 0) {
      longTerm.push("Maintain healthy body composition");
      longTerm.push("Build sustainable fitness habits");
    }

    return { shortTerm, longTerm };
  }

  // Progress visualization helpers
  static generateProgressChartData(
    progressData: ProgressData[],
    metric: 'weight' | 'bodyFat' | 'muscle'
  ): {
    labels: string[];
    data: number[];
  } {
    const labels = progressData.map(entry => 
      entry.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    );

    const data = progressData.map(entry => {
      switch (metric) {
        case 'weight':
          return entry.weight || 0;
        case 'bodyFat':
          return entry.bodyFatPercentage || 0;
        case 'muscle':
          return entry.muscleMassPercentage || 0;
        default:
          return 0;
      }
    });

    return { labels, data };
  }
}