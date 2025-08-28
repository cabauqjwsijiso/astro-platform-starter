import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useAppDispatch, useAppSelector } from '../../store';
import { generateWorkout, resetWorkoutGeneration } from '../../store/slices/workoutSlice';
import { Slider } from '@react-native-community/slider';

interface WorkoutGeneratorScreenProps {
  onWorkoutGenerated: (workout: any) => void;
  onCancel: () => void;
}

const { width } = Dimensions.get('window');

export const WorkoutGeneratorScreen: React.FC<WorkoutGeneratorScreenProps> = ({
  onWorkoutGenerated,
  onCancel,
}) => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector(state => state.user);
  const { scans } = useAppSelector(state => state.bodyScans);
  const { generatedWorkout, isGenerating, error } = useAppSelector(state => state.workouts);

  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [workoutDuration, setWorkoutDuration] = useState(30);
  const [selectedTargetAreas, setSelectedTargetAreas] = useState<string[]>([]);
  const [fitnessLevel, setFitnessLevel] = useState<'beginner' | 'intermediate' | 'advanced'>('intermediate');

  const goalOptions = [
    { id: 'muscle_gain', label: 'Build Muscle', icon: '💪', color: '#FF6B6B' },
    { id: 'weight_loss', label: 'Lose Weight', icon: '🔥', color: '#4ECDC4' },
    { id: 'definition', label: 'Get Toned', icon: '✨', color: '#45B7D1' },
    { id: 'endurance', label: 'Build Endurance', icon: '🏃', color: '#96CEB4' },
  ];

  const targetAreaOptions = [
    { id: 'upper_body', label: 'Upper Body', icon: '💪' },
    { id: 'lower_body', label: 'Lower Body', icon: '🦵' },
    { id: 'core', label: 'Core', icon: '🔥' },
    { id: 'full_body', label: 'Full Body', icon: '🏋️' },
    { id: 'cardio', label: 'Cardio', icon: '❤️' },
  ];

  const fitnessLevels = [
    { id: 'beginner', label: 'Beginner', description: 'New to fitness' },
    { id: 'intermediate', label: 'Intermediate', description: 'Regular exercise' },
    { id: 'advanced', label: 'Advanced', description: 'Experienced athlete' },
  ];

  useEffect(() => {
    if (generatedWorkout) {
      onWorkoutGenerated(generatedWorkout);
    }
  }, [generatedWorkout, onWorkoutGenerated]);

  useEffect(() => {
    return () => {
      dispatch(resetWorkoutGeneration());
    };
  }, [dispatch]);

  const toggleGoal = (goalId: string) => {
    setSelectedGoals(prev => 
      prev.includes(goalId) 
        ? prev.filter(id => id !== goalId)
        : [...prev, goalId]
    );
  };

  const toggleTargetArea = (areaId: string) => {
    setSelectedTargetAreas(prev => 
      prev.includes(areaId) 
        ? prev.filter(id => id !== areaId)
        : [...prev, areaId]
    );
  };

  const handleGenerateWorkout = async () => {
    if (selectedGoals.length === 0) {
      Alert.alert('Select Goals', 'Please select at least one fitness goal');
      return;
    }

    if (!user) {
      Alert.alert('Error', 'User not found');
      return;
    }

    try {
      await dispatch(generateWorkout({
        userId: user.id,
        bodyScans: scans,
        fitnessLevel,
        goals: selectedGoals,
        duration: workoutDuration,
      })).unwrap();
    } catch (error) {
      console.error('Failed to generate workout:', error);
      Alert.alert('Error', 'Failed to generate workout. Please try again.');
    }
  };

  if (isGenerating) {
    return (
      <View style={styles.loadingContainer}>
        <LinearGradient
          colors={['#667eea', '#764ba2']}
          style={styles.loadingGradient}
        >
          <ActivityIndicator size="large" color="#FFFFFF" />
          <Text style={styles.loadingTitle}>Generating Your Workout</Text>
          <Text style={styles.loadingSubtitle}>
            Analyzing your body scan and creating a personalized routine...
          </Text>
          
          <View style={styles.loadingSteps}>
            <Text style={styles.loadingStep}>✓ Analyzing body composition</Text>
            <Text style={styles.loadingStep}>✓ Identifying focus areas</Text>
            <Text style={styles.loadingStep}>⏳ Selecting exercises</Text>
            <Text style={styles.loadingStep}>⏳ Optimizing difficulty</Text>
          </View>
        </LinearGradient>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Workout Generator</Text>
        <Text style={styles.headerSubtitle}>
          Create your personalized bodyweight workout
        </Text>
      </LinearGradient>

      {/* Fitness Level Selection */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Fitness Level</Text>
        <View style={styles.levelContainer}>
          {fitnessLevels.map(level => (
            <TouchableOpacity
              key={level.id}
              style={[
                styles.levelCard,
                fitnessLevel === level.id && styles.levelCardSelected
              ]}
              onPress={() => setFitnessLevel(level.id as any)}
            >
              <Text style={[
                styles.levelLabel,
                fitnessLevel === level.id && styles.levelLabelSelected
              ]}>
                {level.label}
              </Text>
              <Text style={[
                styles.levelDescription,
                fitnessLevel === level.id && styles.levelDescriptionSelected
              ]}>
                {level.description}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Goals Selection */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Fitness Goals</Text>
        <Text style={styles.sectionSubtitle}>Select one or more goals</Text>
        <View style={styles.goalsGrid}>
          {goalOptions.map(goal => (
            <TouchableOpacity
              key={goal.id}
              style={[
                styles.goalCard,
                selectedGoals.includes(goal.id) && [
                  styles.goalCardSelected,
                  { borderColor: goal.color }
                ]
              ]}
              onPress={() => toggleGoal(goal.id)}
            >
              <Text style={styles.goalIcon}>{goal.icon}</Text>
              <Text style={[
                styles.goalLabel,
                selectedGoals.includes(goal.id) && { color: goal.color }
              ]}>
                {goal.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Duration Selection */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Workout Duration</Text>
        <View style={styles.durationContainer}>
          <Text style={styles.durationValue}>{workoutDuration} minutes</Text>
          <Slider
            style={styles.slider}
            minimumValue={15}
            maximumValue={60}
            step={5}
            value={workoutDuration}
            onValueChange={setWorkoutDuration}
            minimumTrackTintColor="#667eea"
            maximumTrackTintColor="#E9ECEF"
            thumbStyle={styles.sliderThumb}
          />
          <View style={styles.durationLabels}>
            <Text style={styles.durationLabel}>15 min</Text>
            <Text style={styles.durationLabel}>60 min</Text>
          </View>
        </View>
      </View>

      {/* Target Areas Selection */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Focus Areas (Optional)</Text>
        <Text style={styles.sectionSubtitle}>
          Leave empty for AI to choose based on your scan
        </Text>
        <View style={styles.areasGrid}>
          {targetAreaOptions.map(area => (
            <TouchableOpacity
              key={area.id}
              style={[
                styles.areaCard,
                selectedTargetAreas.includes(area.id) && styles.areaCardSelected
              ]}
              onPress={() => toggleTargetArea(area.id)}
            >
              <Text style={styles.areaIcon}>{area.icon}</Text>
              <Text style={[
                styles.areaLabel,
                selectedTargetAreas.includes(area.id) && styles.areaLabelSelected
              ]}>
                {area.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Body Scan Status */}
      {scans.length > 0 && (
        <View style={styles.scanStatusContainer}>
          <View style={styles.scanStatusCard}>
            <Text style={styles.scanStatusIcon}>🔍</Text>
            <View style={styles.scanStatusText}>
              <Text style={styles.scanStatusTitle}>Body Scan Available</Text>
              <Text style={styles.scanStatusSubtitle}>
                Your workout will be personalized based on your latest scan
              </Text>
            </View>
          </View>
        </View>
      )}

      {/* Generate Button */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.generateButton}
          onPress={handleGenerateWorkout}
          disabled={isGenerating}
        >
          <LinearGradient
            colors={['#667eea', '#764ba2']}
            style={styles.gradientButton}
          >
            <Text style={styles.generateButtonText}>
              Generate My Workout
            </Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cancelButton}
          onPress={onCancel}
        >
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
      </View>

      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {/* Bottom Spacing */}
      <View style={styles.bottomSpacing} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    padding: 30,
    paddingTop: 60,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  section: {
    margin: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#6C757D',
    marginBottom: 15,
  },
  levelContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  levelCard: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
    borderWidth: 2,
    borderColor: '#E9ECEF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  levelCardSelected: {
    borderColor: '#667eea',
    backgroundColor: '#F0F2FF',
  },
  levelLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  levelLabelSelected: {
    color: '#667eea',
  },
  levelDescription: {
    fontSize: 12,
    color: '#6C757D',
    textAlign: 'center',
  },
  levelDescriptionSelected: {
    color: '#667eea',
  },
  goalsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  goalCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    width: (width - 60) / 2,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: '#E9ECEF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  goalCardSelected: {
    borderWidth: 2,
    backgroundColor: '#F8F9FF',
  },
  goalIcon: {
    fontSize: 32,
    marginBottom: 10,
  },
  goalLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  durationContainer: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  durationValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#667eea',
    textAlign: 'center',
    marginBottom: 15,
  },
  slider: {
    width: '100%',
    height: 40,
  },
  sliderThumb: {
    backgroundColor: '#667eea',
    width: 20,
    height: 20,
  },
  durationLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  durationLabel: {
    fontSize: 12,
    color: '#6C757D',
  },
  areasGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  areaCard: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    width: (width - 70) / 3,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E9ECEF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  areaCardSelected: {
    borderColor: '#667eea',
    backgroundColor: '#F0F2FF',
  },
  areaIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  areaLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  areaLabelSelected: {
    color: '#667eea',
  },
  scanStatusContainer: {
    margin: 20,
  },
  scanStatusCard: {
    backgroundColor: '#E8F5E8',
    padding: 20,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#C3E6C3',
  },
  scanStatusIcon: {
    fontSize: 32,
    marginRight: 15,
  },
  scanStatusText: {
    flex: 1,
  },
  scanStatusTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2D5A2D',
    marginBottom: 3,
  },
  scanStatusSubtitle: {
    fontSize: 14,
    color: '#5A7A5A',
  },
  buttonContainer: {
    margin: 20,
  },
  generateButton: {
    marginBottom: 15,
  },
  gradientButton: {
    paddingVertical: 18,
    paddingHorizontal: 30,
    borderRadius: 25,
    alignItems: 'center',
  },
  generateButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  cancelButton: {
    backgroundColor: '#E9ECEF',
    paddingVertical: 18,
    paddingHorizontal: 30,
    borderRadius: 25,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#6C757D',
    fontSize: 16,
    fontWeight: '600',
  },
  loadingContainer: {
    flex: 1,
  },
  loadingGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  loadingTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 20,
    marginBottom: 10,
    textAlign: 'center',
  },
  loadingSubtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.9,
    textAlign: 'center',
    marginBottom: 40,
  },
  loadingSteps: {
    alignItems: 'flex-start',
  },
  loadingStep: {
    fontSize: 16,
    color: '#FFFFFF',
    marginBottom: 10,
    opacity: 0.8,
  },
  errorContainer: {
    margin: 20,
    backgroundColor: '#FFE6E6',
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#FFB3B3',
  },
  errorText: {
    color: '#D32F2F',
    fontSize: 14,
    textAlign: 'center',
  },
  bottomSpacing: {
    height: 30,
  },
});