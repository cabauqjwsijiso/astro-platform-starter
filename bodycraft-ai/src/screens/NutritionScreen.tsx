import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';

export default function NutritionScreen() {
  const { bmr, dailyTargetKcal, burnedKcalToday, entries } = useSelector((s: RootState) => s.nutrition);

  const intake = entries.reduce((acc, e) => acc + e.calories, 0);
  const net = (intake - burnedKcalToday);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nutrizione</Text>
      <Text style={styles.row}>BMR stimato: {bmr ? `${bmr} kcal` : '—'}</Text>
      <Text style={styles.row}>Target giornaliero: {dailyTargetKcal ? `${dailyTargetKcal} kcal` : '—'}</Text>
      <Text style={styles.row}>Introito odierno: {intake} kcal</Text>
      <Text style={styles.row}>Bruciate (esercizi): {burnedKcalToday} kcal</Text>
      <Text style={styles.row}>Bilancio netto: {net} kcal</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 8 },
  row: { marginBottom: 6 }
});

