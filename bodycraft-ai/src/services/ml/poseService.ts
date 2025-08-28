import { ensureTfReady } from './tfSetup';
import * as posedetection from '@tensorflow-models/pose-detection';

let detector: posedetection.PoseDetector | null = null;

export async function getPoseDetector(): Promise<posedetection.PoseDetector> {
  await ensureTfReady();
  if (detector) return detector;
  detector = await posedetection.createDetector(posedetection.SupportedModels.MoveNet, {
    modelType: 'Lightning',
    enableSmoothing: true,
  } as posedetection.MoveNetModelConfig);
  return detector;
}

export async function estimatePosesFromImage(image: HTMLImageElement | any) {
  const det = await getPoseDetector();
  const poses = await det.estimatePoses(image, { flipHorizontal: false });
  return poses;
}

