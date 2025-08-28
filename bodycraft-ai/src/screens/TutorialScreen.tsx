import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function TutorialScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Modalità tutorial</Text>
      <Text>Guida passo-passo e feedback in tempo reale arriveranno qui.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 22, fontWeight: '600', marginBottom: 12 },
});

