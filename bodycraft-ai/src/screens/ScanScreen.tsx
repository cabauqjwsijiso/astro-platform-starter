import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { useDispatch } from 'react-redux';
import { addScan } from '../store/slices/scansSlice';

export default function ScanScreen() {
  const dispatch = useDispatch();
  const simulateScan = () => {
    dispatch(addScan({
      muscleMassPercent: 42,
      bodyFatDistribution: { torso: 20, legs: 15 },
      weaknessPoints: ['spalle'],
      asymmetries: ['quadricipite dx'],
      timestamp: Date.now(),
    }));
  };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Scansione corporea</Text>
      <Button title="Simula scansione" onPress={simulateScan} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 22, fontWeight: '600', marginBottom: 12 },
});

