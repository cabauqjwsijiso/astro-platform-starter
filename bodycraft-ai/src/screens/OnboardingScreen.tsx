import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { useDispatch } from 'react-redux';
import { setUserProfile } from '../store/slices/userSlice';

export default function OnboardingScreen({ navigation }: any) {
  const dispatch = useDispatch();
  const start = () => {
    dispatch(setUserProfile({ id: 'local', name: 'Utente' }));
    navigation.replace('Main');
  };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>BodyCraft AI</Text>
      <Text style={styles.subtitle}>Allenamenti a corpo libero personalizzati</Text>
      <Button title="Inizia" onPress={start} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 8 },
  subtitle: { fontSize: 16, opacity: 0.7, marginBottom: 24, textAlign: 'center' },
});

