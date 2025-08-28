import { Exercise, Workout, WorkoutSession, WorkoutExercise, BodyScanResult } from '../types';

interface WorkoutGenerationParams {
  userId: string;
  bodyScans: BodyScanResult[];
  fitnessLevel: 'beginner' | 'intermediate' | 'advanced';
  goals: string[];
  duration: number; // minutes
  targetAreas?: string[];
  equipment?: string[];
}

export class WorkoutService {
  private static exerciseDatabase: Exercise[] = [];
  private static isInitialized = false;

  static async initialize(): Promise<void> {
    if (this.isInitialized) return;

    this.exerciseDatabase = await this.loadExerciseDatabase();
    this.isInitialized = true;
  }

  private static async loadExerciseDatabase(): Promise<Exercise[]> {
    // In a real app, this would load from Firebase or API
    return [
      // Push-up variations
      {
        id: 'pushup_basic',
        name: 'Standard Push-ups',
        category: 'push_ups',
        difficulty: 'beginner',
        targetMuscles: ['chest', 'shoulders', 'triceps', 'core'],
        instructions: [
          'Start in plank position with hands shoulder-width apart',
          'Lower your body until chest nearly touches the floor',
          'Push back up to starting position',
          'Keep your core tight throughout the movement'
        ],
        duration: 30,
        reps: 10,
        sets: 3,
        restTime: 60,
        caloriesBurnedPerMinute: 8,
      },
      {
        id: 'pushup_diamond',
        name: 'Diamond Push-ups',
        category: 'push_ups',
        difficulty: 'advanced',
        targetMuscles: ['triceps', 'chest', 'shoulders', 'core'],
        instructions: [
          'Form diamond shape with hands under your chest',
          'Lower body keeping elbows close to sides',
          'Push back up maintaining diamond hand position',
          'Focus on tricep engagement'
        ],
        duration: 30,
        reps: 8,
        sets: 3,
        restTime: 90,
        caloriesBurnedPerMinute: 10,
      },
      {
        id: 'pushup_pike',
        name: 'Pike Push-ups',
        category: 'push_ups',
        difficulty: 'intermediate',
        targetMuscles: ['shoulders', 'triceps', 'upper_chest'],
        instructions: [
          'Start in downward dog position',
          'Lower your head toward the ground',
          'Push back up to starting position',
          'Keep hips elevated throughout'
        ],
        duration: 30,
        reps: 8,
        sets: 3,
        restTime: 75,
        caloriesBurnedPerMinute: 9,
      },

      // Squat variations
      {
        id: 'squat_basic',
        name: 'Bodyweight Squats',
        category: 'squats',
        difficulty: 'beginner',
        targetMuscles: ['quadriceps', 'glutes', 'hamstrings', 'core'],
        instructions: [
          'Stand with feet shoulder-width apart',
          'Lower down as if sitting in a chair',
          'Keep chest up and knees behind toes',
          'Return to standing position'
        ],
        duration: 45,
        reps: 15,
        sets: 3,
        restTime: 60,
        caloriesBurnedPerMinute: 7,
      },
      {
        id: 'squat_jump',
        name: 'Jump Squats',
        category: 'squats',
        difficulty: 'intermediate',
        targetMuscles: ['quadriceps', 'glutes', 'hamstrings', 'calves'],
        instructions: [
          'Start in squat position',
          'Explode up into a jump',
          'Land softly back into squat position',
          'Maintain control throughout movement'
        ],
        duration: 30,
        reps: 12,
        sets: 3,
        restTime: 90,
        caloriesBurnedPerMinute: 12,
      },
      {
        id: 'squat_single_leg',
        name: 'Single Leg Squats (Pistol)',
        category: 'squats',
        difficulty: 'advanced',
        targetMuscles: ['quadriceps', 'glutes', 'core', 'balance'],
        instructions: [
          'Stand on one leg with other leg extended forward',
          'Lower down on standing leg',
          'Return to starting position',
          'Switch legs after completing set'
        ],
        duration: 45,
        reps: 5,
        sets: 3,
        restTime: 120,
        caloriesBurnedPerMinute: 10,
      },

      // Lunge variations
      {
        id: 'lunge_forward',
        name: 'Forward Lunges',
        category: 'lunges',
        difficulty: 'beginner',
        targetMuscles: ['quadriceps', 'glutes', 'hamstrings'],
        instructions: [
          'Step forward into lunge position',
          'Lower back knee toward ground',
          'Push off front foot to return to start',
          'Alternate legs each rep'
        ],
        duration: 60,
        reps: 12,
        sets: 3,
        restTime: 60,
        caloriesBurnedPerMinute: 8,
      },
      {
        id: 'lunge_reverse',
        name: 'Reverse Lunges',
        category: 'lunges',
        difficulty: 'intermediate',
        targetMuscles: ['glutes', 'hamstrings', 'quadriceps'],
        instructions: [
          'Step backward into lunge position',
          'Lower back knee toward ground',
          'Push off back foot to return to start',
          'Focus on glute activation'
        ],
        duration: 60,
        reps: 12,
        sets: 3,
        restTime: 60,
        caloriesBurnedPerMinute: 8,
      },
      {
        id: 'lunge_jumping',
        name: 'Jumping Lunges',
        category: 'lunges',
        difficulty: 'advanced',
        targetMuscles: ['quadriceps', 'glutes', 'calves', 'core'],
        instructions: [
          'Start in lunge position',
          'Jump up switching leg positions',
          'Land softly in opposite lunge',
          'Maintain rhythm and control'
        ],
        duration: 30,
        reps: 10,
        sets: 3,
        restTime: 90,
        caloriesBurnedPerMinute: 14,
      },

      // Plank variations
      {
        id: 'plank_standard',
        name: 'Standard Plank',
        category: 'planks',
        difficulty: 'beginner',
        targetMuscles: ['core', 'shoulders', 'back'],
        instructions: [
          'Hold push-up position on forearms',
          'Keep body in straight line',
          'Engage core muscles',
          'Breathe steadily throughout hold'
        ],
        duration: 30,
        sets: 3,
        restTime: 60,
        caloriesBurnedPerMinute: 5,
      },
      {
        id: 'plank_side',
        name: 'Side Plank',
        category: 'planks',
        difficulty: 'intermediate',
        targetMuscles: ['obliques', 'core', 'shoulders'],
        instructions: [
          'Lie on side with forearm on ground',
          'Lift hips to form straight line',
          'Hold position engaging obliques',
          'Switch sides after completing hold'
        ],
        duration: 20,
        sets: 3,
        restTime: 60,
        caloriesBurnedPerMinute: 6,
      },
      {
        id: 'plank_up_down',
        name: 'Plank Up-Downs',
        category: 'planks',
        difficulty: 'advanced',
        targetMuscles: ['core', 'shoulders', 'triceps', 'chest'],
        instructions: [
          'Start in forearm plank',
          'Push up to high plank one arm at a time',
          'Lower back down to forearm plank',
          'Alternate leading arm each rep'
        ],
        duration: 45,
        reps: 8,
        sets: 3,
        restTime: 90,
        caloriesBurnedPerMinute: 9,
      },

      // Burpee variations
      {
        id: 'burpee_basic',
        name: 'Standard Burpees',
        category: 'burpees',
        difficulty: 'intermediate',
        targetMuscles: ['full_body', 'cardio'],
        instructions: [
          'Start standing, drop to squat position',
          'Jump back to plank position',
          'Do a push-up',
          'Jump feet back to squat, then jump up'
        ],
        duration: 45,
        reps: 8,
        sets: 3,
        restTime: 120,
        caloriesBurnedPerMinute: 15,
      },
      {
        id: 'burpee_half',
        name: 'Half Burpees',
        category: 'burpees',
        difficulty: 'beginner',
        targetMuscles: ['legs', 'core', 'cardio'],
        instructions: [
          'Start standing, drop to squat position',
          'Jump back to plank position',
          'Jump feet back to squat',
          'Stand up (no jump at end)'
        ],
        duration: 45,
        reps: 10,
        sets: 3,
        restTime: 90,
        caloriesBurnedPerMinute: 12,
      },

      // Mountain climber variations
      {
        id: 'mountain_climber_basic',
        name: 'Mountain Climbers',
        category: 'mountain_climbers',
        difficulty: 'intermediate',
        targetMuscles: ['core', 'shoulders', 'legs', 'cardio'],
        instructions: [
          'Start in plank position',
          'Alternate bringing knees to chest',
          'Maintain plank position with upper body',
          'Keep core engaged throughout'
        ],
        duration: 30,
        sets: 3,
        restTime: 60,
        caloriesBurnedPerMinute: 11,
      },
      {
        id: 'mountain_climber_cross_body',
        name: 'Cross-body Mountain Climbers',
        category: 'mountain_climbers',
        difficulty: 'advanced',
        targetMuscles: ['obliques', 'core', 'shoulders'],
        instructions: [
          'Start in plank position',
          'Bring knee across body to opposite elbow',
          'Alternate legs in controlled motion',
          'Focus on oblique engagement'
        ],
        duration: 30,
        sets: 3,
        restTime: 75,
        caloriesBurnedPerMinute: 12,
      },

      // Jumping jack variations
      {
        id: 'jumping_jack_basic',
        name: 'Jumping Jacks',
        category: 'jumping_jacks',
        difficulty: 'beginner',
        targetMuscles: ['full_body', 'cardio'],
        instructions: [
          'Start with feet together, arms at sides',
          'Jump feet apart while raising arms overhead',
          'Jump back to starting position',
          'Maintain steady rhythm'
        ],
        duration: 45,
        sets: 3,
        restTime: 45,
        caloriesBurnedPerMinute: 10,
      },

      // Core exercises
      {
        id: 'crunch_basic',
        name: 'Basic Crunches',
        category: 'crunches',
        difficulty: 'beginner',
        targetMuscles: ['abs', 'core'],
        instructions: [
          'Lie on back with knees bent',
          'Place hands behind head',
          'Lift shoulders off ground',
          'Lower back down with control'
        ],
        duration: 45,
        reps: 15,
        sets: 3,
        restTime: 45,
        caloriesBurnedPerMinute: 4,
      },
      {
        id: 'crunch_bicycle',
        name: 'Bicycle Crunches',
        category: 'crunches',
        difficulty: 'intermediate',
        targetMuscles: ['abs', 'obliques'],
        instructions: [
          'Lie on back with hands behind head',
          'Bring opposite elbow to knee',
          'Alternate sides in pedaling motion',
          'Keep core engaged throughout'
        ],
        duration: 45,
        reps: 20,
        sets: 3,
        restTime: 60,
        caloriesBurnedPerMinute: 6,
      },
    ];
  }

  static async generatePersonalizedWorkout(params: WorkoutGenerationParams): Promise<Workout> {
    await this.initialize();

    const {
      userId,
      bodyScans,
      fitnessLevel,
      goals,
      duration,
      targetAreas = [],
    } = params;

    // Analyze body scan data to determine focus areas
    const focusAreas = this.analyzeFocusAreas(bodyScans, goals);
    
    // Select appropriate exercises based on parameters
    const selectedExercises = this.selectExercises({
      fitnessLevel,
      focusAreas,
      targetAreas,
      duration,
    });

    // Create workout structure
    const workoutExercises = this.createWorkoutStructure(
      selectedExercises,
      duration,
      fitnessLevel
    );

    const totalCalories = this.calculateTotalCalories(workoutExercises);

    const workout: Workout = {
      id: `workout_${Date.now()}`,
      userId,
      name: this.generateWorkoutName(focusAreas, fitnessLevel),
      exercises: workoutExercises,
      totalDuration: duration,
      estimatedCaloriesBurned: totalCalories,
      difficulty: fitnessLevel,
      targetAreas: focusAreas,
      createdAt: new Date(),
    };

    return workout;
  }

  private static analyzeFocusAreas(
    bodyScans: BodyScanResult[],
    goals: string[]
  ): string[] {
    const focusAreas: string[] = [];

    if (bodyScans.length > 0) {
      const latestScan = bodyScans[0];

      // Analyze muscle weaknesses
      latestScan.muscleWeaknesses.forEach(weakness => {
        if (weakness.weaknessLevel === 'severe' || weakness.weaknessLevel === 'moderate') {
          focusAreas.push(weakness.muscleGroup.toLowerCase());
        }
      });

      // Analyze body composition for goals
      if (goals.includes('muscle_gain') && latestScan.muscleMassPercentage < 40) {
        focusAreas.push('strength', 'muscle_building');
      }

      if (goals.includes('weight_loss') && latestScan.bodyFatPercentage > 20) {
        focusAreas.push('cardio', 'fat_burning');
      }

      if (goals.includes('definition')) {
        focusAreas.push('toning', 'core');
      }
    }

    // Default focus areas if no scan data
    if (focusAreas.length === 0) {
      if (goals.includes('muscle_gain')) focusAreas.push('strength');
      if (goals.includes('weight_loss')) focusAreas.push('cardio');
      if (goals.includes('definition')) focusAreas.push('toning');
      if (goals.includes('endurance')) focusAreas.push('cardio');
    }

    return focusAreas;
  }

  private static selectExercises(params: {
    fitnessLevel: string;
    focusAreas: string[];
    targetAreas: string[];
    duration: number;
  }): Exercise[] {
    const { fitnessLevel, focusAreas, duration } = params;
    
    let availableExercises = this.exerciseDatabase.filter(exercise => {
      // Filter by difficulty level
      if (fitnessLevel === 'beginner' && exercise.difficulty === 'advanced') return false;
      if (fitnessLevel === 'advanced' && exercise.difficulty === 'beginner') return false;
      
      return true;
    });

    // Prioritize exercises based on focus areas
    const prioritizedExercises: Exercise[] = [];
    const generalExercises: Exercise[] = [];

    availableExercises.forEach(exercise => {
      const isRelevant = focusAreas.some(area => {
        if (area === 'cardio') {
          return ['burpees', 'jumping_jacks', 'mountain_climbers'].includes(exercise.category);
        }
        if (area === 'strength' || area === 'muscle_building') {
          return ['push_ups', 'squats', 'lunges'].includes(exercise.category);
        }
        if (area === 'core') {
          return ['planks', 'crunches', 'mountain_climbers'].includes(exercise.category);
        }
        if (area === 'upper body') {
          return ['push_ups', 'planks'].includes(exercise.category);
        }
        if (area === 'lower body') {
          return ['squats', 'lunges'].includes(exercise.category);
        }
        return false;
      });

      if (isRelevant) {
        prioritizedExercises.push(exercise);
      } else {
        generalExercises.push(exercise);
      }
    });

    // Select exercises for the workout
    const selectedExercises: Exercise[] = [];
    const exercisesNeeded = Math.ceil(duration / 8); // Approximately 8 minutes per exercise

    // First, add prioritized exercises
    const shuffledPrioritized = this.shuffleArray([...prioritizedExercises]);
    selectedExercises.push(...shuffledPrioritized.slice(0, Math.ceil(exercisesNeeded * 0.7)));

    // Fill remaining slots with general exercises
    const remaining = exercisesNeeded - selectedExercises.length;
    if (remaining > 0) {
      const shuffledGeneral = this.shuffleArray([...generalExercises]);
      selectedExercises.push(...shuffledGeneral.slice(0, remaining));
    }

    return selectedExercises.slice(0, exercisesNeeded);
  }

  private static createWorkoutStructure(
    exercises: Exercise[],
    totalDuration: number,
    fitnessLevel: string
  ): WorkoutExercise[] {
    const workoutExercises: WorkoutExercise[] = [];
    
    // Calculate time per exercise
    const timePerExercise = totalDuration / exercises.length;
    
    exercises.forEach(exercise => {
      let sets = exercise.sets || 3;
      let reps = exercise.reps || 10;
      let restTime = exercise.restTime || 60;

      // Adjust based on fitness level
      if (fitnessLevel === 'beginner') {
        sets = Math.max(1, sets - 1);
        reps = Math.max(5, Math.round(reps * 0.7));
        restTime = Math.min(90, restTime + 30);
      } else if (fitnessLevel === 'advanced') {
        sets = Math.min(5, sets + 1);
        reps = Math.round(reps * 1.3);
        restTime = Math.max(30, restTime - 15);
      }

      workoutExercises.push({
        exercise,
        sets,
        reps,
        restTime,
      });
    });

    return workoutExercises;
  }

  private static calculateTotalCalories(workoutExercises: WorkoutExercise[]): number {
    let totalCalories = 0;

    workoutExercises.forEach(workoutExercise => {
      const { exercise, sets } = workoutExercise;
      const exerciseTimeMinutes = (exercise.duration * sets + workoutExercise.restTime * (sets - 1)) / 60;
      totalCalories += exercise.caloriesBurnedPerMinute * exerciseTimeMinutes;
    });

    return Math.round(totalCalories);
  }

  private static generateWorkoutName(focusAreas: string[], fitnessLevel: string): string {
    const levelNames = {
      beginner: 'Starter',
      intermediate: 'Power',
      advanced: 'Elite',
    };

    const areaNames: { [key: string]: string } = {
      cardio: 'Cardio Blast',
      strength: 'Strength Builder',
      core: 'Core Crusher',
      'upper body': 'Upper Body',
      'lower body': 'Lower Body',
      'full body': 'Full Body',
    };

    const primaryArea = focusAreas[0] || 'full body';
    const areaName = areaNames[primaryArea] || 'Total Body';
    const levelName = levelNames[fitnessLevel as keyof typeof levelNames];

    return `${levelName} ${areaName} Workout`;
  }

  private static shuffleArray<T>(array: T[]): T[] {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  // Workout session management
  static async startWorkoutSession(workoutId: string, userId: string): Promise<WorkoutSession> {
    const session: WorkoutSession = {
      id: `session_${Date.now()}`,
      workoutId,
      userId,
      startTime: new Date(),
      exercisesCompleted: [],
      totalCaloriesBurned: 0,
    };

    return session;
  }

  static async completeExercise(params: {
    sessionId: string;
    exerciseId: string;
    repsCompleted: number[];
    duration: number;
    formScore?: number;
  }): Promise<any> {
    const { sessionId, exerciseId, repsCompleted, duration, formScore } = params;
    
    // Find the exercise to calculate calories
    const exercise = this.exerciseDatabase.find(ex => ex.id === exerciseId);
    const caloriesBurned = exercise ? 
      Math.round(exercise.caloriesBurnedPerMinute * (duration / 60)) : 0;

    return {
      exerciseId,
      setsCompleted: repsCompleted.length,
      repsCompleted,
      duration,
      caloriesBurned,
      formScore,
    };
  }

  static async finishWorkoutSession(sessionId: string): Promise<WorkoutSession> {
    // In a real app, this would update the session in Firebase
    // For now, return a mock completed session
    return {
      id: sessionId,
      workoutId: 'workout_id',
      userId: 'user_id',
      startTime: new Date(Date.now() - 30 * 60000), // 30 minutes ago
      endTime: new Date(),
      exercisesCompleted: [],
      totalCaloriesBurned: 250,
    };
  }

  static async getUserWorkouts(userId: string): Promise<Workout[]> {
    // Fetch user's saved workouts from Firebase
    return [];
  }

  static async getWorkoutHistory(userId: string): Promise<WorkoutSession[]> {
    // Fetch user's workout history from Firebase
    return [];
  }

  static async getExerciseDatabase(): Promise<Exercise[]> {
    await this.initialize();
    return this.exerciseDatabase;
  }

  static async saveWorkout(workout: Workout): Promise<void> {
    // Save workout to Firebase
    console.log('Saving workout:', workout);
  }

  static async getWorkoutRecommendations(
    userId: string,
    preferences: {
      duration?: number;
      intensity?: string;
      targetAreas?: string[];
    }
  ): Promise<Workout[]> {
    // Generate workout recommendations based on user preferences
    const recommendations: Workout[] = [];
    
    // This would implement ML-based recommendations
    // For now, return empty array
    return recommendations;
  }
}