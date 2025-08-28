import { Exercise, WorkoutPlan, ExerciseLevel } from '../../store/slices/workoutsSlice';
import { FitnessGoal } from '../../store/slices/userSlice';

const EXERCISES: Exercise[] = [
  { id: 'pushup_beg', name: 'Push-up', level: 'beginner', primaryMuscles: ['petto', 'tricipiti'] },
  { id: 'pushup_int', name: 'Push-up con piedi sollevati', level: 'intermediate', primaryMuscles: ['petto', 'tricipiti'] },
  { id: 'pushup_adv', name: 'Archer push-up', level: 'advanced', primaryMuscles: ['petto', 'tricipiti'] },
  { id: 'squat_beg', name: 'Squat a corpo libero', level: 'beginner', primaryMuscles: ['gambe', 'glutei'] },
  { id: 'squat_int', name: 'Squat bulgaro', level: 'intermediate', primaryMuscles: ['gambe', 'glutei'] },
  { id: 'squat_adv', name: 'Pistol squat assistito', level: 'advanced', primaryMuscles: ['gambe', 'glutei'] },
  { id: 'plank_beg', name: 'Plank', level: 'beginner', primaryMuscles: ['core'] },
  { id: 'plank_int', name: 'Plank con sollevamento braccio/gamba', level: 'intermediate', primaryMuscles: ['core'] },
  { id: 'plank_adv', name: 'Side plank avanzato', level: 'advanced', primaryMuscles: ['core'] },
  { id: 'row_beg', name: 'Inverted row (tavolo)', level: 'beginner', primaryMuscles: ['schiena', 'bicipiti'] },
  { id: 'dips_beg', name: 'Dips su panca', level: 'beginner', primaryMuscles: ['tricipiti', 'petto'] },
];

export function generateWorkout(goal: FitnessGoal, level: ExerciseLevel): WorkoutPlan {
  const pickByLevel = EXERCISES.filter(e => e.level === level);
  const chosen = pickByLevel.slice(0, 5).map((e, idx) => ({
    ...e,
    sets: 3,
    reps: goal === 'massa' ? 8 + (idx % 3) * 2 : goal === 'dimagrimento' ? 15 : 12,
    durationSec: e.primaryMuscles.includes('core') ? (goal === 'dimagrimento' ? 60 : 45) : undefined,
  }));
  return {
    id: String(Date.now()),
    goal,
    level,
    date: new Date().toISOString(),
    exercises: chosen,
  };
}

