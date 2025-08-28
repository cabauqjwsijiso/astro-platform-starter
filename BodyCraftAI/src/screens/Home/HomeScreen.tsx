import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useAppDispatch, useAppSelector } from '../../store';
import { fetchUserScans } from '../../store/slices/bodyScanSlice';
import { fetchDailyNutrition } from '../../store/slices/nutritionSlice';
import { fetchWorkoutHistory } from '../../store/slices/workoutSlice';
import { CircularProgress } from '../../components/UI/CircularProgress';
import { BodyScanCamera } from '../../components/BodyScanner/BodyScanCamera';
import { ScanResultsView } from '../../components/BodyScanner/ScanResultsView';
import { WorkoutGeneratorScreen } from '../../components/WorkoutGenerator/WorkoutGeneratorScreen';
import { WorkoutPreview } from '../../components/WorkoutGenerator/WorkoutPreview';
import { NutritionDashboard } from '../../components/CalorieTracker/NutritionDashboard';
import { AIChat } from '../../components/Chat/AIChat';

const { width } = Dimensions.get('window');

interface HomeScreenProps {
  // Navigation props would go here in a real app
}

export const HomeScreen: React.FC<HomeScreenProps> = () => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector(state => state.user);
  const { scans, currentScan } = useAppSelector(state => state.bodyScans);
  const { currentDayNutrition, calorieGoal } = useAppSelector(state => state.nutrition);
  const { workoutHistory } = useAppSelector(state => state.workouts);

  const [currentView, setCurrentView] = useState<
    'home' | 'scanner' | 'scan-results' | 'workout-generator' | 'workout-preview' | 'nutrition' | 'chat'
  >('home');
  const [selectedWorkout, setSelectedWorkout] = useState<any>(null);

  useEffect(() => {
    if (user) {
      // Fetch initial data
      dispatch(fetchUserScans(user.id));
      dispatch(fetchDailyNutrition({ userId: user.id, date: new Date() }));
      dispatch(fetchWorkoutHistory(user.id));
    }
  }, [dispatch, user]);

  const handleStartBodyScan = () => {
    setCurrentView('scanner');
  };

  const handleScanComplete = (scanResult: any) => {
    setCurrentView('scan-results');
  };

  const handleGenerateWorkout = () => {
    setCurrentView('workout-generator');
  };

  const handleWorkoutGenerated = (workout: any) => {
    setSelectedWorkout(workout);
    setCurrentView('workout-preview');
  };

  const handleStartWorkout = () => {
    Alert.alert(
      'Start Workout',
      'This would start the workout session with real-time tracking.',
      [{ text: 'OK' }]
    );
  };

  const handleOpenNutrition = () => {
    setCurrentView('nutrition');
  };

  const handleOpenChat = () => {
    setCurrentView('chat');
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    const name = user?.name?.split(' ')[0] || 'there';
    
    if (hour < 12) return `Good morning, ${name}!`;
    if (hour < 17) return `Good afternoon, ${name}!`;
    return `Good evening, ${name}!`;
  };

  const getTodaysStats = () => {
    const caloriesConsumed = currentDayNutrition?.totalCalories || 0;
    const caloriesBurned = currentDayNutrition?.caloriesBurned || 0;
    const workoutsThisWeek = workoutHistory?.filter(w => {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return new Date(w.startTime) >= weekAgo;
    }).length || 0;

    return { caloriesConsumed, caloriesBurned, workoutsThisWeek };
  };

  if (currentView === 'scanner') {
    return (
      <BodyScanCamera
        onScanComplete={handleScanComplete}
        onCancel={() => setCurrentView('home')}
      />
    );
  }

  if (currentView === 'scan-results' && currentScan) {
    return (
      <ScanResultsView
        scanResult={currentScan}
        onClose={() => setCurrentView('home')}
        onStartWorkout={handleGenerateWorkout}
      />
    );
  }

  if (currentView === 'workout-generator') {
    return (
      <WorkoutGeneratorScreen
        onWorkoutGenerated={handleWorkoutGenerated}
        onCancel={() => setCurrentView('home')}
      />
    );
  }

  if (currentView === 'workout-preview' && selectedWorkout) {
    return (
      <WorkoutPreview
        workout={selectedWorkout}
        onStartWorkout={handleStartWorkout}
        onModifyWorkout={() => setCurrentView('workout-generator')}
        onSaveWorkout={() => {
          Alert.alert('Saved!', 'Workout saved to your library');
          setCurrentView('home');
        }}
      />
    );
  }

  if (currentView === 'nutrition') {
    return (
      <NutritionDashboard
        onAddFood={() => Alert.alert('Add Food', 'Food logging interface would open here')}
        onViewHistory={() => Alert.alert('History', 'Nutrition history would open here')}
      />
    );
  }

  if (currentView === 'chat') {
    return (
      <AIChat
        onClose={() => setCurrentView('home')}
      />
    );
  }

  const { caloriesConsumed, caloriesBurned, workoutsThisWeek } = getTodaysStats();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.header}
      >
        <Text style={styles.greeting}>{getGreeting()}</Text>
        <Text style={styles.headerSubtitle}>Ready to crush your fitness goals?</Text>
      </LinearGradient>

      {/* Quick Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statsCard}>
          <View style={styles.statItem}>
            <CircularProgress
              percentage={(caloriesConsumed / calorieGoal) * 100}
              radius={30}
              strokeWidth={6}
              color="#4CAF50"
              backgroundColor="#E9ECEF"
            >
              <Text style={styles.statNumber}>{caloriesConsumed}</Text>
            </CircularProgress>
            <Text style={styles.statLabel}>Calories</Text>
          </View>
          
          <View style={styles.statItem}>
            <CircularProgress
              percentage={Math.min((caloriesBurned / 500) * 100, 100)}
              radius={30}
              strokeWidth={6}
              color="#FF6B6B"
              backgroundColor="#E9ECEF"
            >
              <Text style={styles.statNumber}>{caloriesBurned}</Text>
            </CircularProgress>
            <Text style={styles.statLabel}>Burned</Text>
          </View>
          
          <View style={styles.statItem}>
            <CircularProgress
              percentage={Math.min((workoutsThisWeek / 5) * 100, 100)}
              radius={30}
              strokeWidth={6}
              color="#667eea"
              backgroundColor="#E9ECEF"
            >
              <Text style={styles.statNumber}>{workoutsThisWeek}</Text>
            </CircularProgress>
            <Text style={styles.statLabel}>Workouts</Text>
          </View>
        </View>
      </View>

      {/* Main Actions */}
      <View style={styles.actionsContainer}>
        <Text style={styles.sectionTitle}>What would you like to do?</Text>
        
        <View style={styles.actionGrid}>
          <TouchableOpacity 
            style={styles.actionCard}
            onPress={handleStartBodyScan}
          >
            <LinearGradient
              colors={['#4ECDC4', '#44A08D']}
              style={styles.actionGradient}
            >
              <Text style={styles.actionIcon}>📸</Text>
              <Text style={styles.actionTitle}>Body Scan</Text>
              <Text style={styles.actionDescription}>
                3D analysis of your body composition
              </Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionCard}
            onPress={handleGenerateWorkout}
          >
            <LinearGradient
              colors={['#667eea', '#764ba2']}
              style={styles.actionGradient}
            >
              <Text style={styles.actionIcon}>💪</Text>
              <Text style={styles.actionTitle}>Generate Workout</Text>
              <Text style={styles.actionDescription}>
                AI-powered personalized routines
              </Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionCard}
            onPress={handleOpenNutrition}
          >
            <LinearGradient
              colors={['#FF6B6B', '#EE5A6F']}
              style={styles.actionGradient}
            >
              <Text style={styles.actionIcon}>🍎</Text>
              <Text style={styles.actionTitle}>Nutrition</Text>
              <Text style={styles.actionDescription}>
                Track calories and macronutrients
              </Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionCard}
            onPress={handleOpenChat}
          >
            <LinearGradient
              colors={['#4CAF50', '#45A049']}
              style={styles.actionGradient}
            >
              <Text style={styles.actionIcon}>🤖</Text>
              <Text style={styles.actionTitle}>AI Coach</Text>
              <Text style={styles.actionDescription}>
                Get personalized advice and tips
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>

      {/* Recent Activity */}
      <View style={styles.activityContainer}>
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        
        {scans.length > 0 && (
          <View style={styles.activityCard}>
            <View style={styles.activityHeader}>
              <Text style={styles.activityIcon}>📊</Text>
              <View style={styles.activityInfo}>
                <Text style={styles.activityTitle}>Latest Body Scan</Text>
                <Text style={styles.activityDate}>
                  {new Date(scans[0].timestamp).toLocaleDateString()}
                </Text>
              </View>
            </View>
            <Text style={styles.activityDescription}>
              Muscle mass: {scans[0].muscleMassPercentage.toFixed(1)}% • 
              Body fat: {scans[0].bodyFatPercentage.toFixed(1)}%
            </Text>
          </View>
        )}

        {workoutHistory.length > 0 && (
          <View style={styles.activityCard}>
            <View style={styles.activityHeader}>
              <Text style={styles.activityIcon}>🏋️</Text>
              <View style={styles.activityInfo}>
                <Text style={styles.activityTitle}>Last Workout</Text>
                <Text style={styles.activityDate}>
                  {new Date(workoutHistory[0].startTime).toLocaleDateString()}
                </Text>
              </View>
            </View>
            <Text style={styles.activityDescription}>
              Burned {workoutHistory[0].totalCaloriesBurned} calories • 
              {workoutHistory[0].exercisesCompleted.length} exercises completed
            </Text>
          </View>
        )}

        {currentDayNutrition && currentDayNutrition.meals.length > 0 && (
          <View style={styles.activityCard}>
            <View style={styles.activityHeader}>
              <Text style={styles.activityIcon}>🥗</Text>
              <View style={styles.activityInfo}>
                <Text style={styles.activityTitle}>Today's Nutrition</Text>
                <Text style={styles.activityDate}>
                  {currentDayNutrition.meals.length} meals logged
                </Text>
              </View>
            </View>
            <Text style={styles.activityDescription}>
              {currentDayNutrition.totalCalories} calories • 
              {currentDayNutrition.totalProtein}g protein
            </Text>
          </View>
        )}

        {scans.length === 0 && workoutHistory.length === 0 && (
          <View style={styles.emptyActivity}>
            <Text style={styles.emptyActivityText}>
              Start your fitness journey by taking your first body scan!
            </Text>
            <TouchableOpacity 
              style={styles.startButton}
              onPress={handleStartBodyScan}
            >
              <Text style={styles.startButtonText}>Get Started</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Quick Tips */}
      <View style={styles.tipsContainer}>
        <Text style={styles.sectionTitle}>💡 Today's Tip</Text>
        <View style={styles.tipCard}>
          <Text style={styles.tipText}>
            Consistency beats perfection! Even a 15-minute workout is better than no workout. 
            Small daily actions compound into amazing results over time.
          </Text>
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
  },
  greeting: {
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
  statsContainer: {
    margin: 20,
  },
  statsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 25,
    flexDirection: 'row',
    justifyContent: 'space-around',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#333',
  },
  statLabel: {
    fontSize: 12,
    color: '#6C757D',
    marginTop: 8,
  },
  actionsContainer: {
    margin: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
    width: (width - 60) / 2,
    marginBottom: 15,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  actionGradient: {
    padding: 25,
    borderRadius: 20,
    alignItems: 'center',
    minHeight: 140,
    justifyContent: 'center',
  },
  actionIcon: {
    fontSize: 32,
    marginBottom: 10,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
    textAlign: 'center',
  },
  actionDescription: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.9,
    textAlign: 'center',
    lineHeight: 16,
  },
  activityContainer: {
    margin: 20,
  },
  activityCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  activityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  activityIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  activityInfo: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  activityDate: {
    fontSize: 12,
    color: '#6C757D',
    marginTop: 2,
  },
  activityDescription: {
    fontSize: 14,
    color: '#6C757D',
    lineHeight: 18,
  },
  emptyActivity: {
    backgroundColor: '#FFFFFF',
    padding: 30,
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  emptyActivityText: {
    fontSize: 16,
    color: '#6C757D',
    textAlign: 'center',
    marginBottom: 20,
  },
  startButton: {
    backgroundColor: '#667eea',
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 20,
  },
  startButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  tipsContainer: {
    margin: 20,
  },
  tipCard: {
    backgroundColor: '#E8F5E8',
    padding: 20,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#C3E6C3',
  },
  tipText: {
    fontSize: 14,
    color: '#2D5A2D',
    lineHeight: 20,
    textAlign: 'center',
  },
  bottomSpacing: {
    height: 30,
  },
});