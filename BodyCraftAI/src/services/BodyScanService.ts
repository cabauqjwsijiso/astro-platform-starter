import * as tf from '@tensorflow/tfjs';
import '@tensorflow/tfjs-react-native';
import { BodyScanResult, CameraFrame, BodyPose, Keypoint, MLModelResult } from '../types';

export class BodyScanService {
  private static posenetModel: tf.GraphModel | null = null;
  private static bodyCompositionModel: tf.GraphModel | null = null;
  private static isInitialized = false;

  static async initialize(): Promise<void> {
    if (this.isInitialized) return;

    try {
      // Initialize TensorFlow.js platform
      await tf.ready();

      // Load PoseNet model for body pose detection
      this.posenetModel = await tf.loadGraphModel('https://tfhub.dev/google/tfjs-model/movenet/singlepose/lightning/4', {
        fromTFHub: true,
      });

      // Load custom body composition model (would be trained separately)
      // For demo purposes, we'll simulate this
      this.bodyCompositionModel = await this.loadBodyCompositionModel();

      this.isInitialized = true;
      console.log('BodyScanService initialized successfully');
    } catch (error) {
      console.error('Failed to initialize BodyScanService:', error);
      throw error;
    }
  }

  private static async loadBodyCompositionModel(): Promise<tf.GraphModel> {
    // In a real implementation, this would load a custom trained model
    // For now, we'll create a simple mock model
    const model = tf.sequential({
      layers: [
        tf.layers.dense({ inputShape: [34], units: 64, activation: 'relu' }),
        tf.layers.dense({ units: 32, activation: 'relu' }),
        tf.layers.dense({ units: 16, activation: 'relu' }),
        tf.layers.dense({ units: 2, activation: 'sigmoid' }), // muscle mass %, body fat %
      ],
    });

    return model as any;
  }

  static async initializeScan(userId: string): Promise<BodyScanResult> {
    if (!this.isInitialized) {
      await this.initialize();
    }

    const scanResult: BodyScanResult = {
      id: `scan_${Date.now()}`,
      userId,
      timestamp: new Date(),
      muscleMassPercentage: 0,
      bodyFatPercentage: 0,
      bodyFatDistribution: {
        arms: 0,
        chest: 0,
        abdomen: 0,
        thighs: 0,
        calves: 0,
      },
      muscleWeaknesses: [],
      bodyAsymmetries: [],
      bmr: 0,
    };

    return scanResult;
  }

  static async processFrame(frame: CameraFrame, scanId: string): Promise<{
    poses: BodyPose[];
    progress: number;
  }> {
    if (!this.posenetModel) {
      throw new Error('PoseNet model not initialized');
    }

    try {
      // Convert frame data to tensor
      const imageTensor = tf.tensor3d(
        new Uint8Array(frame.data),
        [frame.height, frame.width, 3],
        'int32'
      );

      // Preprocess image for MoveNet
      const resized = tf.image.resizeBilinear(imageTensor, [192, 192]);
      const normalized = tf.cast(resized, 'int32');
      const batched = tf.expandDims(normalized, 0);

      // Run pose detection
      const predictions = await this.posenetModel.predict(batched) as tf.Tensor;
      const poses = await this.processPoseNetOutput(predictions);

      // Calculate progress based on pose completeness
      const progress = this.calculateScanProgress(poses);

      // Cleanup tensors
      imageTensor.dispose();
      resized.dispose();
      normalized.dispose();
      batched.dispose();
      predictions.dispose();

      return { poses, progress };
    } catch (error) {
      console.error('Error processing frame:', error);
      throw error;
    }
  }

  private static async processPoseNetOutput(predictions: tf.Tensor): Promise<BodyPose[]> {
    const data = await predictions.data();
    const poses: BodyPose[] = [];

    // MoveNet returns 17 keypoints with [y, x, confidence] format
    const keypointNames = [
      'nose', 'left_eye', 'right_eye', 'left_ear', 'right_ear',
      'left_shoulder', 'right_shoulder', 'left_elbow', 'right_elbow',
      'left_wrist', 'right_wrist', 'left_hip', 'right_hip',
      'left_knee', 'right_knee', 'left_ankle', 'right_ankle'
    ];

    const keypoints: Keypoint[] = [];
    for (let i = 0; i < 17; i++) {
      const y = data[i * 3];
      const x = data[i * 3 + 1];
      const score = data[i * 3 + 2];

      keypoints.push({
        x: x * 192, // Scale back to image coordinates
        y: y * 192,
        score,
        name: keypointNames[i],
      });
    }

    // Calculate overall pose confidence
    const avgConfidence = keypoints.reduce((sum, kp) => sum + kp.score, 0) / keypoints.length;

    poses.push({
      keypoints,
      score: avgConfidence,
    });

    return poses;
  }

  private static calculateScanProgress(poses: BodyPose[]): number {
    if (poses.length === 0) return 0;

    const pose = poses[0];
    const requiredKeypoints = ['left_shoulder', 'right_shoulder', 'left_hip', 'right_hip'];
    const detectedKeypoints = pose.keypoints.filter(kp => 
      requiredKeypoints.includes(kp.name) && kp.score > 0.5
    );

    return Math.min((detectedKeypoints.length / requiredKeypoints.length) * 100, 90);
  }

  static async completeScan(scanId: string): Promise<BodyScanResult> {
    // In a real implementation, this would process all collected frames
    // and generate comprehensive body analysis
    
    const mockAnalysis = await this.generateMockBodyAnalysis();
    
    return {
      id: scanId,
      userId: 'current_user',
      timestamp: new Date(),
      ...mockAnalysis,
    };
  }

  private static async generateMockBodyAnalysis(): Promise<Partial<BodyScanResult>> {
    // Simulate AI analysis with realistic values
    const muscleMassPercentage = 35 + Math.random() * 20; // 35-55%
    const bodyFatPercentage = 10 + Math.random() * 15; // 10-25%

    return {
      muscleMassPercentage,
      bodyFatPercentage,
      bodyFatDistribution: {
        arms: Math.random() * 20 + 10,
        chest: Math.random() * 15 + 8,
        abdomen: Math.random() * 25 + 15,
        thighs: Math.random() * 20 + 12,
        calves: Math.random() * 10 + 5,
      },
      muscleWeaknesses: [
        {
          muscleGroup: 'Core',
          weaknessLevel: 'moderate' as const,
          recommendations: [
            'Focus on plank variations',
            'Add rotational exercises',
            'Increase training frequency to 4x/week'
          ]
        }
      ],
      bodyAsymmetries: [
        {
          area: 'Shoulders',
          severity: 'mild' as const,
          description: 'Right shoulder slightly higher than left'
        }
      ],
      bmr: this.calculateBMR(muscleMassPercentage, bodyFatPercentage),
    };
  }

  private static calculateBMR(muscleMass: number, bodyFat: number): number {
    // Simplified BMR calculation based on body composition
    // Real implementation would use more sophisticated algorithms
    const baseBMR = 1500; // Base metabolic rate
    const muscleBonus = muscleMass * 15; // Muscle tissue burns more calories
    const fatPenalty = bodyFat * 5; // Fat tissue burns fewer calories
    
    return Math.round(baseBMR + muscleBonus - fatPenalty);
  }

  static async analyzeScan(scanId: string): Promise<BodyScanResult> {
    // Enhanced analysis with AI recommendations
    const basicScan = await this.completeScan(scanId);
    
    // Add AI-powered insights
    const insights = await this.generateAIInsights(basicScan);
    
    return {
      ...basicScan,
      muscleWeaknesses: insights.weaknesses,
      bodyAsymmetries: insights.asymmetries,
    };
  }

  private static async generateAIInsights(scan: BodyScanResult): Promise<{
    weaknesses: any[];
    asymmetries: any[];
  }> {
    // Simulate AI analysis
    const weaknesses = [
      {
        muscleGroup: 'Upper Body',
        weaknessLevel: scan.muscleMassPercentage < 40 ? 'moderate' : 'mild',
        recommendations: [
          'Increase push-up variations',
          'Add pull-up progressions',
          'Focus on compound movements'
        ]
      }
    ];

    const asymmetries = [
      {
        area: 'Posture',
        severity: 'mild' as const,
        description: 'Minor forward head posture detected'
      }
    ];

    return { weaknesses, asymmetries };
  }

  static async getUserScans(userId: string): Promise<BodyScanResult[]> {
    // In a real app, this would fetch from Firebase
    // For now, return mock data
    return [];
  }

  static async saveBodyScan(scan: BodyScanResult): Promise<void> {
    // Save to Firebase Firestore
    console.log('Saving body scan:', scan);
  }

  // Utility methods for body measurements
  static calculateBodyFatFromMeasurements(measurements: {
    waist: number;
    neck: number;
    height: number;
    hip?: number; // For women
  }, gender: 'male' | 'female'): number {
    // Navy method for body fat calculation
    if (gender === 'male') {
      return 495 / (1.0324 - 0.19077 * Math.log10(measurements.waist - measurements.neck) + 0.15456 * Math.log10(measurements.height)) - 450;
    } else {
      const hip = measurements.hip || measurements.waist;
      return 495 / (1.29579 - 0.35004 * Math.log10(measurements.waist + hip - measurements.neck) + 0.22100 * Math.log10(measurements.height)) - 450;
    }
  }

  static estimateMuscleMass(weight: number, bodyFatPercentage: number): number {
    const leanBodyMass = weight * (1 - bodyFatPercentage / 100);
    // Muscle mass is approximately 45-50% of lean body mass
    return leanBodyMass * 0.47;
  }
}