import { WorkoutPlanDay, ExerciseVariant } from '@/store/slices/workoutSlice';
import { FitnessGoal } from '@/store/slices/userSlice';

export function generateBodyweightPlan(goal: FitnessGoal, level: 'principiante' | 'intermedio' | 'avanzato', analysis: {
  weakPoints: string[];
  asymmetries: string[];
}): { plan: WorkoutPlanDay[]; library: ExerciseVariant[] } {
  const library: ExerciseVariant[] = [
    { id: 'pushup', name: 'Push-up', difficulty: 2, targetMuscles: ['petto', 'tricipiti', 'spalle'] },
    { id: 'squat', name: 'Squat a corpo libero', difficulty: 1, targetMuscles: ['gambe', 'glutei'] },
    { id: 'plank', name: 'Plank', difficulty: 1, targetMuscles: ['core'] },
    { id: 'row-inverted', name: 'Rematore inverso', difficulty: 3, targetMuscles: ['schiena', 'bicipiti'] },
    { id: 'lunge', name: 'Affondi', difficulty: 2, targetMuscles: ['gambe', 'glutei'] },
  ];

  const intensity = level === 'avanzato' ? '12-20' : level === 'intermedio' ? '8-15' : '6-10';
  const sets = level === 'avanzato' ? 4 : 3;

  const days: WorkoutPlanDay[] = [
    { day: 'Lunedì', exercises: [ { exerciseId: 'pushup', sets, reps: intensity }, { exerciseId: 'plank', sets, reps: '30-60s' } ] },
    { day: 'Mercoledì', exercises: [ { exerciseId: 'squat', sets, reps: intensity }, { exerciseId: 'lunge', sets, reps: intensity } ] },
    { day: 'Venerdì', exercises: [ { exerciseId: 'row-inverted', sets, reps: intensity }, { exerciseId: 'plank', sets, reps: '30-60s' } ] },
  ];

  // TODO: Adjust plan based on goal, weakPoints, and asymmetries
  return { plan: days, library };
}

