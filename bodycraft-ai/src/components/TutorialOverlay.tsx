import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function TutorialOverlay({ text }: { text: string }) {
  return (
    <View style={styles.overlay} pointerEvents="none">
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: { position: 'absolute', bottom: 24, left: 16, right: 16, backgroundColor: 'rgba(0,0,0,0.6)', padding: 12, borderRadius: 12 },
  text: { color: '#fff', textAlign: 'center' }
});

