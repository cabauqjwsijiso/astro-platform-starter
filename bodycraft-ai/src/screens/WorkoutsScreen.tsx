import React, { useMemo } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';

export default function WorkoutsScreen() {
  const { plan, level } = useSelector((s: RootState) => s.workout);
  const empty = useMemo(() => plan.length === 0, [plan]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Allenamenti ({level})</Text>
      {empty ? (
        <Text style={styles.subtitle}>Nessun piano ancora. Completa una scansione per generarlo.</Text>
      ) : (
        <FlatList
          data={plan}
          keyExtractor={(d) => d.day}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>{item.day}</Text>
              {item.exercises.map((e, idx) => (
                <Text key={idx} style={styles.row}>{e.reps} x {e.sets} — {e.exerciseId}</Text>
              ))}
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 8 },
  subtitle: { opacity: 0.7 },
  card: { padding: 12, borderRadius: 12, backgroundColor: '#f4f4f5', marginBottom: 10 },
  cardTitle: { fontWeight: '700', marginBottom: 6 },
  row: { opacity: 0.9 }
});

