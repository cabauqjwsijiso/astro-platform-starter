import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';

export default function ProgressScreen() {
  const { history, goals } = useSelector((s: RootState) => s.progress);
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Progressi</Text>
      <Text style={styles.subtitle}>Obiettivi — Settimanali: {goals.weekly ?? '—'} | Mensili: {goals.monthly ?? '—'}</Text>
      <FlatList
        data={history}
        keyExtractor={(i) => String(i.date)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text>{new Date(item.date).toLocaleDateString()}</Text>
            <Text>Peso: {item.weightKg ?? '—'} kg</Text>
            <Text>BF%: {item.bodyFatPercent ?? '—'}</Text>
            <Text>MM%: {item.muscleMassPercent ?? '—'}</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Nessun dato storico ancora.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 8 },
  subtitle: { opacity: 0.7, marginBottom: 10 },
  card: { padding: 12, borderRadius: 12, backgroundColor: '#f4f4f5', marginBottom: 10 },
  empty: { opacity: 0.7 }
});

