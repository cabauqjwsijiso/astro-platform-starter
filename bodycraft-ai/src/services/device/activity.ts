import * as Device from 'expo-device';
import { Accelerometer } from 'expo-sensors';

export async function startActivityEstimation(onUpdate: (estimate: number) => void) {
  Accelerometer.setUpdateInterval(1000);
  return Accelerometer.addListener(({ x, y, z }) => {
    const magnitude = Math.sqrt(x * x + y * y + z * z);
    const estimate = Math.max(0, (magnitude - 1) * 100);
    onUpdate(estimate);
  });
}

export function getDeviceName(): string {
  return Device.modelName ?? 'Unknown Device';
}

