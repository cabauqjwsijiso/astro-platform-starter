import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Alert,
  Dimensions,
  Animated,
} from 'react-native';
import { Camera, useCameraDevices, useFrameProcessor } from 'react-native-vision-camera';
import { useAppDispatch, useAppSelector } from '../../store';
import {
  startBodyScan,
  processFrame,
  completeScan,
  updateScanProgress,
  resetScan,
} from '../../store/slices/bodyScanSlice';
import { BodyScanService } from '../../services/BodyScanService';

interface BodyScanCameraProps {
  onScanComplete: (scanResult: any) => void;
  onCancel: () => void;
}

const { width, height } = Dimensions.get('window');

export const BodyScanCamera: React.FC<BodyScanCameraProps> = ({
  onScanComplete,
  onCancel,
}) => {
  const dispatch = useAppDispatch();
  const { currentScan, isScanning, scanProgress, error } = useAppSelector(
    state => state.bodyScans
  );
  const { user } = useAppSelector(state => state.user);

  const devices = useCameraDevices();
  const device = devices.back;

  const [hasPermission, setHasPermission] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [scanStep, setScanStep] = useState<'front' | 'side' | 'back'>('front');
  
  const progressAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    checkCameraPermission();
    initializeBodyScan();

    return () => {
      dispatch(resetScan());
    };
  }, []);

  useEffect(() => {
    // Animate progress bar
    Animated.timing(progressAnim, {
      toValue: scanProgress,
      duration: 500,
      useNativeDriver: false,
    }).start();

    // Pulse animation for scanning indicator
    if (isScanning) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.2,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  }, [scanProgress, isScanning]);

  const checkCameraPermission = async () => {
    try {
      const permission = await Camera.requestCameraPermission();
      setHasPermission(permission === 'authorized');
    } catch (error) {
      console.error('Camera permission error:', error);
      Alert.alert('Error', 'Camera permission is required for body scanning');
    }
  };

  const initializeBodyScan = async () => {
    if (!user) return;

    try {
      await BodyScanService.initialize();
      dispatch(startBodyScan(user.id));
    } catch (error) {
      console.error('Failed to initialize body scan:', error);
      Alert.alert('Error', 'Failed to initialize body scanner');
    }
  };

  const frameProcessor = useFrameProcessor((frame) => {
    'worklet';
    
    if (!currentScan || !isScanning) return;

    try {
      // Convert frame to processable format
      const frameData = {
        width: frame.width,
        height: frame.height,
        data: new Uint8Array(frame.width * frame.height * 3), // Simplified
      };

      // Process frame on JS thread
      runOnJS(processFrameData)(frameData);
    } catch (error) {
      console.error('Frame processing error:', error);
    }
  }, [currentScan, isScanning]);

  const processFrameData = async (frameData: any) => {
    if (!currentScan) return;

    try {
      const result = await dispatch(processFrame({
        frame: frameData,
        scanId: currentScan.id,
      })).unwrap();

      // Update progress
      dispatch(updateScanProgress(result.progress || 0));

      // Check if scan is complete for current pose
      if (result.progress >= 90) {
        await advanceToNextStep();
      }
    } catch (error) {
      console.error('Frame processing failed:', error);
    }
  };

  const advanceToNextStep = async () => {
    if (scanStep === 'front') {
      setScanStep('side');
      dispatch(updateScanProgress(33));
    } else if (scanStep === 'side') {
      setScanStep('back');
      dispatch(updateScanProgress(66));
    } else {
      await completeScanProcess();
    }
  };

  const completeScanProcess = async () => {
    if (!currentScan) return;

    try {
      const result = await dispatch(completeScan(currentScan.id)).unwrap();
      dispatch(updateScanProgress(100));
      
      setTimeout(() => {
        onScanComplete(result);
      }, 1000);
    } catch (error) {
      console.error('Failed to complete scan:', error);
      Alert.alert('Error', 'Failed to complete body scan');
    }
  };

  const handleCancel = () => {
    dispatch(resetScan());
    onCancel();
  };

  const getScanInstructions = () => {
    switch (scanStep) {
      case 'front':
        return 'Stand facing the camera with arms slightly away from your body';
      case 'side':
        return 'Turn to your right side and maintain the same position';
      case 'back':
        return 'Turn to face away from the camera';
      default:
        return 'Follow the on-screen instructions';
    }
  };

  if (!hasPermission) {
    return (
      <View style={styles.permissionContainer}>
        <Text style={styles.permissionText}>
          Camera permission is required for body scanning
        </Text>
        <TouchableOpacity
          style={styles.permissionButton}
          onPress={checkCameraPermission}
        >
          <Text style={styles.permissionButtonText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (!device) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Camera not available</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Camera
        style={styles.camera}
        device={device}
        isActive={isActive}
        frameProcessor={frameProcessor}
        frameProcessorFps={5}
      />

      {/* Overlay with body outline guide */}
      <View style={styles.overlay}>
        <View style={styles.bodyGuide}>
          <Animated.View
            style={[
              styles.bodyOutline,
              { transform: [{ scale: pulseAnim }] }
            ]}
          />
        </View>

        {/* Instructions */}
        <View style={styles.instructionsContainer}>
          <Text style={styles.instructionsTitle}>
            Body Scan - {scanStep.toUpperCase()} VIEW
          </Text>
          <Text style={styles.instructionsText}>
            {getScanInstructions()}
          </Text>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <Animated.View
              style={[
                styles.progressFill,
                {
                  width: progressAnim.interpolate({
                    inputRange: [0, 100],
                    outputRange: ['0%', '100%'],
                  }),
                },
              ]}
            />
          </View>
          <Text style={styles.progressText}>{Math.round(scanProgress)}%</Text>
        </View>

        {/* Controls */}
        <View style={styles.controlsContainer}>
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={handleCancel}
          >
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>

          {scanProgress >= 90 && scanStep !== 'back' && (
            <TouchableOpacity
              style={styles.nextButton}
              onPress={advanceToNextStep}
            >
              <Text style={styles.nextButtonText}>Next Pose</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  camera: {
    flex: 1,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'space-between',
  },
  bodyGuide: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bodyOutline: {
    width: 200,
    height: 400,
    borderWidth: 2,
    borderColor: '#00FF88',
    borderRadius: 100,
    opacity: 0.7,
  },
  instructionsContainer: {
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    padding: 20,
    margin: 20,
    borderRadius: 10,
  },
  instructionsTitle: {
    color: '#00FF88',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  instructionsText: {
    color: '#FFFFFF',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 22,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    padding: 15,
    borderRadius: 10,
  },
  progressBar: {
    flex: 1,
    height: 8,
    backgroundColor: '#333',
    borderRadius: 4,
    marginRight: 15,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#00FF88',
    borderRadius: 4,
  },
  progressText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    minWidth: 40,
  },
  controlsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    margin: 20,
  },
  cancelButton: {
    backgroundColor: '#FF4444',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  cancelButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  nextButton: {
    backgroundColor: '#00FF88',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  nextButtonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: 'bold',
  },
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
    padding: 20,
  },
  permissionText: {
    color: '#FFFFFF',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 30,
  },
  permissionButton: {
    backgroundColor: '#00FF88',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  permissionButtonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: 'bold',
  },
  errorContainer: {
    position: 'absolute',
    bottom: 100,
    left: 20,
    right: 20,
    backgroundColor: '#FF4444',
    padding: 15,
    borderRadius: 10,
  },
  errorText: {
    color: '#FFFFFF',
    fontSize: 16,
    textAlign: 'center',
  },
});