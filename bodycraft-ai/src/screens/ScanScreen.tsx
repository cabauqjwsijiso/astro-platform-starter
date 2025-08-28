import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useDispatch } from 'react-redux';
import { setScanResult } from '@/store/slices/scanSlice';

export default function ScanScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [isScanning, setIsScanning] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    if (!permission) {
      requestPermission();
    }
  }, [permission]);

  const handleMockScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      dispatch(setScanResult({
        lastScanAt: Date.now(),
        metrics: {
          muscleMassPercent: 41.5,
          bodyFatDistribution: { torace: 15, addome: 22, gambe: 12 },
          weakPoints: ['deltoidi posteriori', 'core'],
          asymmetries: ['quadricipite sinistro > destro 6%'],
          bmrEstimateKcal: 1680
        }
      }));
      setIsScanning(false);
    }, 1200);
  };

  return (
    <View style={styles.container}>
      {permission?.granted ? (
        <CameraView style={styles.camera} facing="back" />
      ) : (
        <Text style={styles.info}>Permesso fotocamera richiesto per la scansione 3D.</Text>
      )}
      <TouchableOpacity style={styles.button} onPress={handleMockScan} disabled={!permission?.granted || isScanning}>
        <Text style={styles.buttonText}>{isScanning ? 'Scansione...' : 'Avvia scansione 3D (demo)'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  camera: { flex: 1 },
  info: { padding: 16, textAlign: 'center' },
  button: { margin: 16, padding: 16, backgroundColor: '#111', borderRadius: 12, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '600' }
});

