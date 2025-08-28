import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { useDispatch } from 'react-redux';
import { addFoodEntry, setNutritionMetrics } from '../store/slices/nutritionSlice';

export default function NutritionScreen() {
  const dispatch = useDispatch();
  const simulateBmr = () => {
    dispatch(setNutritionMetrics({ bmr: 1650, tdee: 2300, dailyTargetCalories: 2000 }));
  };
  const addFood = () => {
    dispatch(addFoodEntry({ id: String(Date.now()), name: 'Pasto esempio', calories: 550, protein: 35, carbs: 60, fats: 18, timestamp: Date.now() }));
  };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nutrizione</Text>
      <Button title="Calcola BMR/TDEE" onPress={simulateBmr} />
      <View style={{ height: 12 }} />
      <Button title="Aggiungi alimento" onPress={addFood} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 22, fontWeight: '600', marginBottom: 12 },
});

