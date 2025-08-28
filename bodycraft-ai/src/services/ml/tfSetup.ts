import * as tf from '@tensorflow/tfjs';
import '@tensorflow/tfjs-react-native';

let initialized = false;

export async function ensureTfReady(): Promise<void> {
  if (initialized) return;
  await tf.ready();
  initialized = true;
}

export function getBackend(): string {
  return tf.getBackend();
}

