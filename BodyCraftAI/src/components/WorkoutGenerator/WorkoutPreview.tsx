import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Workout, WorkoutExercise } from '../../types';

interface WorkoutPreviewProps {
  workout: Workout;
  onStartWorkout: () => void;
  onModifyWorkout: () => void;
  onSaveWorkout: () => void;
}

const { width } = Dimensions.get('window');

export const WorkoutPreview: React.FC<WorkoutPreviewProps> = ({
  workout,
  onStartWorkout,
  onModifyWorkout,
  onSaveWorkout,
}) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return '#4CAF50';
      case 'intermediate':
        return '#FF9800';
      case 'advanced':
        return '#F44336';
      default:
        return '#757575';
    }
  };

  const getCategoryIcon = (category: string) => {
    const icons: { [key: string]: string } = {
      push_ups: '💪',
      squats: '🦵',
      lunges: '🏃',
      planks: '🔥',
      burpees: '⚡',
      mountain_climbers: '🏔️',
      jumping_jacks: '🤸',
      crunches: '💯',
      pull_ups: '🏋️',
      dips: '💺',
    };
    return icons[category] || '🏋️';
  };

  const formatDuration = (seconds: number) => {
    if (seconds >= 60) {
      const minutes = Math.floor(seconds / 60);
      const remainingSeconds = seconds % 60;
      return remainingSeconds > 0 ? `${minutes}m ${remainingSeconds}s` : `${minutes}m`;
    }
    return `${seconds}s`;
  };

  const renderExerciseCard = (workoutExercise: WorkoutExercise, index: number) => {
    const { exercise, sets, reps, restTime } = workoutExercise;
    
    return (
      <View key={exercise.id} style={styles.exerciseCard}>
        <View style={styles.exerciseHeader}>
          <View style={styles.exerciseNumber}>
            <Text style={styles.exerciseNumberText}>{index + 1}</Text>
          </View>
          <View style={styles.exerciseInfo}>
            <Text style={styles.exerciseName}>{exercise.name}</Text>
            <View style={styles.exerciseMeta}>
              <Text style={styles.exerciseIcon}>
                {getCategoryIcon(exercise.category)}
              </Text>
              <View style={[
                styles.difficultyBadge,
                { backgroundColor: getDifficultyColor(exercise.difficulty) }
              ]}>
                <Text style={styles.difficultyText}>
                  {exercise.difficulty.toUpperCase()}
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.exerciseStats}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{sets}</Text>
            <Text style={styles.statLabel}>Sets</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{reps}</Text>
            <Text style={styles.statLabel}>Reps</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{formatDuration(exercise.duration)}</Text>
            <Text style={styles.statLabel}>Duration</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{formatDuration(restTime)}</Text>
            <Text style={styles.statLabel}>Rest</Text>
          </View>
        </View>

        <View style={styles.targetMuscles}>
          <Text style={styles.targetMusclesLabel}>Target: </Text>
          <Text style={styles.targetMusclesText}>
            {exercise.targetMuscles.join(', ')}
          </Text>
        </View>

        <View style={styles.exerciseInstructions}>
          <Text style={styles.instructionsTitle}>Instructions:</Text>
          {exercise.instructions.slice(0, 2).map((instruction, idx) => (
            <Text key={idx} style={styles.instructionText}>
              • {instruction}
            </Text>
          ))}
          {exercise.instructions.length > 2 && (
            <Text style={styles.moreInstructions}>
              +{exercise.instructions.length - 2} more steps
            </Text>
          )}
        </View>
      </View>
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>{workout.name}</Text>
        <View style={styles.headerStats}>
          <View style={styles.headerStat}>
            <Text style={styles.headerStatValue}>{workout.totalDuration}</Text>
            <Text style={styles.headerStatLabel}>minutes</Text>
          </View>
          <View style={styles.headerStat}>
            <Text style={styles.headerStatValue}>{workout.exercises.length}</Text>
            <Text style={styles.headerStatLabel}>exercises</Text>
          </View>
          <View style={styles.headerStat}>
            <Text style={styles.headerStatValue}>{workout.estimatedCaloriesBurned}</Text>
            <Text style={styles.headerStatLabel}>calories</Text>
          </View>
        </View>
      </LinearGradient>

      {/* Workout Overview */}
      <View style={styles.overviewContainer}>
        <View style={styles.overviewCard}>
          <Text style={styles.overviewTitle}>Workout Overview</Text>
          <View style={styles.overviewGrid}>
            <View style={styles.overviewItem}>
              <Text style={styles.overviewIcon}>🎯</Text>
              <Text style={styles.overviewLabel}>Difficulty</Text>
              <View style={[
                styles.difficultyBadge,
                { backgroundColor: getDifficultyColor(workout.difficulty) }
              ]}>
                <Text style={styles.difficultyText}>
                  {workout.difficulty.toUpperCase()}
                </Text>
              </View>
            </View>
            <View style={styles.overviewItem}>
              <Text style={styles.overviewIcon}>💪</Text>
              <Text style={styles.overviewLabel}>Focus Areas</Text>
              <Text style={styles.overviewValue}>
                {workout.targetAreas.slice(0, 2).join(', ')}
                {workout.targetAreas.length > 2 && ` +${workout.targetAreas.length - 2}`}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Exercise List */}
      <View style={styles.exercisesSection}>
        <Text style={styles.sectionTitle}>Exercises ({workout.exercises.length})</Text>
        {workout.exercises.map((workoutExercise, index) => 
          renderExerciseCard(workoutExercise, index)
        )}
      </View>

      {/* Workout Tips */}
      <View style={styles.tipsContainer}>
        <Text style={styles.tipsTitle}>💡 Workout Tips</Text>
        <View style={styles.tipsList}>
          <Text style={styles.tip}>• Warm up with light movement for 5 minutes</Text>
          <Text style={styles.tip}>• Focus on proper form over speed</Text>
          <Text style={styles.tip}>• Stay hydrated throughout your workout</Text>
          <Text style={styles.tip}>• Listen to your body and rest when needed</Text>
          <Text style={styles.tip}>• Cool down with stretching after completion</Text>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionContainer}>
        <TouchableOpacity
          style={styles.startButton}
          onPress={onStartWorkout}
        >
          <LinearGradient
            colors={['#4CAF50', '#45A049']}
            style={styles.gradientButton}
          >
            <Text style={styles.startButtonText}>Start Workout</Text>
          </LinearGradient>
        </TouchableOpacity>

        <View style={styles.secondaryButtons}>
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={onSaveWorkout}
          >
            <Text style={styles.secondaryButtonText}>Save for Later</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={onModifyWorkout}
          >
            <Text style={styles.secondaryButtonText}>Modify</Text>
          </TouchableOpacity>
        </View>
      </View>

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
    marginBottom: 20,
    textAlign: 'center',
  },
  headerStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  headerStat: {
    alignItems: 'center',
  },
  headerStatValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  headerStatLabel: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
    marginTop: 2,
  },
  overviewContainer: {
    margin: 20,
  },
  overviewCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  overviewTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  overviewGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  overviewItem: {
    alignItems: 'center',
    flex: 1,
  },
  overviewIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  overviewLabel: {
    fontSize: 14,
    color: '#6C757D',
    marginBottom: 8,
  },
  overviewValue: {
    fontSize: 12,
    color: '#333',
    textAlign: 'center',
    fontWeight: '600',
  },
  exercisesSection: {
    margin: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  exerciseCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  exerciseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  exerciseNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#667eea',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  exerciseNumberText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  exerciseMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  exerciseIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  difficultyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  difficultyText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  exerciseStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#F8F9FA',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#667eea',
  },
  statLabel: {
    fontSize: 12,
    color: '#6C757D',
    marginTop: 2,
  },
  targetMuscles: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 15,
  },
  targetMusclesLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6C757D',
  },
  targetMusclesText: {
    fontSize: 14,
    color: '#333',
    flex: 1,
  },
  exerciseInstructions: {
    backgroundColor: '#F0F2FF',
    padding: 15,
    borderRadius: 10,
  },
  instructionsTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#667eea',
    marginBottom: 8,
  },
  instructionText: {
    fontSize: 13,
    color: '#333',
    lineHeight: 18,
    marginBottom: 4,
  },
  moreInstructions: {
    fontSize: 12,
    color: '#667eea',
    fontStyle: 'italic',
    marginTop: 4,
  },
  tipsContainer: {
    margin: 20,
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tipsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  tipsList: {
    marginLeft: 10,
  },
  tip: {
    fontSize: 14,
    color: '#6C757D',
    lineHeight: 20,
    marginBottom: 8,
  },
  actionContainer: {
    margin: 20,
  },
  startButton: {
    marginBottom: 15,
  },
  gradientButton: {
    paddingVertical: 18,
    paddingHorizontal: 30,
    borderRadius: 25,
    alignItems: 'center',
  },
  startButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  secondaryButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  secondaryButton: {
    backgroundColor: '#E9ECEF',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 20,
    flex: 1,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#6C757D',
    fontSize: 16,
    fontWeight: '600',
  },
  bottomSpacing: {
    height: 30,
  },
});