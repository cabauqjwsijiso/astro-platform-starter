import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { useDispatch } from 'react-redux';
import { addPlan } from '../store/slices/workoutsSlice';

export default function WorkoutScreen() {
  const dispatch = useDispatch();
  const generateWorkout = () => {
    dispatch(addPlan({
      id: String(Date.now()),
      goal: 'definizione',
      level: 'beginner',
      date: new Date().toISOString(),
      exercises: [
        { id: 'pu', name: 'Push-up', level: 'beginner', primaryMuscles: ['petto', 'tricipiti'], reps: 12, sets: 3 },
        { id: 'sq', name: 'Squat a corpo libero', level: 'beginner', primaryMuscles: ['gambe', 'glutei'], reps: 15, sets: 3 },
        { id: 'pl', name: 'Plank', level: 'beginner', primaryMuscles: ['core'], durationSec: 45, sets: 3 },
      ],
    }));
  };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Allenamenti</Text>
      <Button title="Genera allenamento" onPress={generateWorkout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 22, fontWeight: '600', marginBottom: 12 },
});

