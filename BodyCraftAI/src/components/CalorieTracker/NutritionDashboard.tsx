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
import { PieChart, BarChart } from 'react-native-chart-kit';
import LinearGradient from 'react-native-linear-gradient';
import { useAppDispatch, useAppSelector } from '../../store';
import {
  fetchDailyNutrition,
  addMealEntry,
  updateCurrentDayCalories,
} from '../../store/slices/nutritionSlice';
import { CircularProgress } from '../UI/CircularProgress';

interface NutritionDashboardProps {
  onAddFood: () => void;
  onViewHistory: () => void;
}

const { width } = Dimensions.get('window');

export const NutritionDashboard: React.FC<NutritionDashboardProps> = ({
  onAddFood,
  onViewHistory,
}) => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector(state => state.user);
  const { 
    currentDayNutrition, 
    calorieGoal, 
    macroGoals, 
    isLoading 
  } = useAppSelector(state => state.nutrition);

  const [selectedDate, setSelectedDate] = useState(new Date());

  useEffect(() => {
    if (user) {
      dispatch(fetchDailyNutrition({ userId: user.id, date: selectedDate }));
    }
  }, [dispatch, user, selectedDate]);

  const caloriesConsumed = currentDayNutrition?.totalCalories || 0;
  const caloriesBurned = currentDayNutrition?.caloriesBurned || 0;
  const netCalories = caloriesConsumed - caloriesBurned;
  const remainingCalories = calorieGoal - netCalories;

  const proteinConsumed = currentDayNutrition?.totalProtein || 0;
  const carbsConsumed = currentDayNutrition?.totalCarbs || 0;
  const fatConsumed = currentDayNutrition?.totalFat || 0;

  // Chart data
  const macroData = [
    {
      name: 'Protein',
      population: proteinConsumed,
      color: '#FF6B6B',
      legendFontColor: '#333',
      legendFontSize: 12,
    },
    {
      name: 'Carbs',
      population: carbsConsumed,
      color: '#4ECDC4',
      legendFontColor: '#333',
      legendFontSize: 12,
    },
    {
      name: 'Fat',
      population: fatConsumed,
      color: '#45B7D1',
      legendFontColor: '#333',
      legendFontSize: 12,
    },
  ];

  const weeklyData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        data: [1850, 1950, 1750, 2100, 1900, 2200, 1800], // Mock data
      },
    ],
  };

  const chartConfig = {
    backgroundColor: '#ffffff',
    backgroundGradientFrom: '#ffffff',
    backgroundGradientTo: '#ffffff',
    color: (opacity = 1) => `rgba(102, 126, 234, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(51, 51, 51, ${opacity})`,
    strokeWidth: 2,
    barPercentage: 0.7,
    useShadowColorFromDataset: false,
  };

  const getCalorieStatus = () => {
    if (remainingCalories > 200) {
      return { color: '#4CAF50', message: 'On track' };
    } else if (remainingCalories > 0) {
      return { color: '#FF9800', message: 'Almost there' };
    } else {
      return { color: '#F44336', message: 'Over goal' };
    }
  };

  const getMacroProgress = (consumed: number, goal: number) => {
    return Math.min((consumed / goal) * 100, 100);
  };

  const status = getCalorieStatus();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Nutrition Dashboard</Text>
        <Text style={styles.headerDate}>
          {selectedDate.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </Text>
      </LinearGradient>

      {/* Calorie Summary */}
      <View style={styles.calorieSection}>
        <View style={styles.calorieCard}>
          <View style={styles.calorieHeader}>
            <Text style={styles.calorieSectionTitle}>Daily Calories</Text>
            <TouchableOpacity onPress={onAddFood} style={styles.addButton}>
              <Text style={styles.addButtonText}>+ Add Food</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.calorieProgress}>
            <CircularProgress
              percentage={(netCalories / calorieGoal) * 100}
              radius={80}
              strokeWidth={12}
              color={status.color}
              backgroundColor="#E9ECEF"
            >
              <View style={styles.calorieCenter}>
                <Text style={[styles.calorieValue, { color: status.color }]}>
                  {netCalories}
                </Text>
                <Text style={styles.calorieLabel}>of {calorieGoal}</Text>
                <Text style={[styles.calorieStatus, { color: status.color }]}>
                  {status.message}
                </Text>
              </View>
            </CircularProgress>
          </View>

          <View style={styles.calorieBreakdown}>
            <View style={styles.breakdownItem}>
              <Text style={styles.breakdownValue}>{caloriesConsumed}</Text>
              <Text style={styles.breakdownLabel}>Consumed</Text>
            </View>
            <View style={styles.breakdownDivider} />
            <View style={styles.breakdownItem}>
              <Text style={styles.breakdownValue}>{caloriesBurned}</Text>
              <Text style={styles.breakdownLabel}>Burned</Text>
            </View>
            <View style={styles.breakdownDivider} />
            <View style={styles.breakdownItem}>
              <Text style={[
                styles.breakdownValue,
                { color: remainingCalories >= 0 ? '#4CAF50' : '#F44336' }
              ]}>
                {Math.abs(remainingCalories)}
              </Text>
              <Text style={styles.breakdownLabel}>
                {remainingCalories >= 0 ? 'Remaining' : 'Over'}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Macronutrients */}
      <View style={styles.macroSection}>
        <Text style={styles.sectionTitle}>Macronutrients</Text>
        
        <View style={styles.macroCards}>
          <View style={styles.macroCard}>
            <Text style={styles.macroName}>Protein</Text>
            <View style={styles.macroProgress}>
              <View style={styles.macroProgressBar}>
                <View 
                  style={[
                    styles.macroProgressFill,
                    { 
                      width: `${getMacroProgress(proteinConsumed, macroGoals.protein)}%`,
                      backgroundColor: '#FF6B6B'
                    }
                  ]} 
                />
              </View>
              <Text style={styles.macroValue}>
                {proteinConsumed}g / {macroGoals.protein}g
              </Text>
            </View>
          </View>

          <View style={styles.macroCard}>
            <Text style={styles.macroName}>Carbs</Text>
            <View style={styles.macroProgress}>
              <View style={styles.macroProgressBar}>
                <View 
                  style={[
                    styles.macroProgressFill,
                    { 
                      width: `${getMacroProgress(carbsConsumed, macroGoals.carbs)}%`,
                      backgroundColor: '#4ECDC4'
                    }
                  ]} 
                />
              </View>
              <Text style={styles.macroValue}>
                {carbsConsumed}g / {macroGoals.carbs}g
              </Text>
            </View>
          </View>

          <View style={styles.macroCard}>
            <Text style={styles.macroName}>Fat</Text>
            <View style={styles.macroProgress}>
              <View style={styles.macroProgressBar}>
                <View 
                  style={[
                    styles.macroProgressFill,
                    { 
                      width: `${getMacroProgress(fatConsumed, macroGoals.fat)}%`,
                      backgroundColor: '#45B7D1'
                    }
                  ]} 
                />
              </View>
              <Text style={styles.macroValue}>
                {fatConsumed}g / {macroGoals.fat}g
              </Text>
            </View>
          </View>
        </View>

        {/* Macro Distribution Chart */}
        <View style={styles.chartContainer}>
          <Text style={styles.chartTitle}>Macro Distribution</Text>
          <PieChart
            data={macroData}
            width={width - 80}
            height={200}
            chartConfig={chartConfig}
            accessor="population"
            backgroundColor="transparent"
            paddingLeft="15"
            absolute={false}
          />
        </View>
      </View>

      {/* Recent Meals */}
      <View style={styles.mealsSection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Today's Meals</Text>
          <TouchableOpacity onPress={onViewHistory}>
            <Text style={styles.viewAllText}>View All</Text>
          </TouchableOpacity>
        </View>

        {currentDayNutrition?.meals?.length ? (
          currentDayNutrition.meals.slice(0, 3).map((meal, index) => (
            <View key={meal.id} style={styles.mealCard}>
              <View style={styles.mealHeader}>
                <Text style={styles.mealTime}>
                  {meal.mealType.charAt(0).toUpperCase() + meal.mealType.slice(1)}
                </Text>
                <Text style={styles.mealCalories}>
                  {Math.round(meal.foodItem.caloriesPerUnit * meal.quantity)} cal
                </Text>
              </View>
              <Text style={styles.mealName}>
                {meal.foodItem.name} × {meal.quantity}
              </Text>
              <View style={styles.mealMacros}>
                <Text style={styles.mealMacro}>
                  P: {Math.round(meal.foodItem.macros.protein * meal.quantity)}g
                </Text>
                <Text style={styles.mealMacro}>
                  C: {Math.round(meal.foodItem.macros.carbs * meal.quantity)}g
                </Text>
                <Text style={styles.mealMacro}>
                  F: {Math.round(meal.foodItem.macros.fat * meal.quantity)}g
                </Text>
              </View>
            </View>
          ))
        ) : (
          <View style={styles.emptyMeals}>
            <Text style={styles.emptyMealsText}>No meals logged today</Text>
            <TouchableOpacity onPress={onAddFood} style={styles.addMealButton}>
              <Text style={styles.addMealButtonText}>Add Your First Meal</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Weekly Trend */}
      <View style={styles.trendSection}>
        <Text style={styles.sectionTitle}>Weekly Calorie Trend</Text>
        <View style={styles.chartContainer}>
          <BarChart
            data={weeklyData}
            width={width - 80}
            height={200}
            chartConfig={chartConfig}
            style={styles.chart}
            showValuesOnTopOfBars={true}
          />
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <TouchableOpacity style={styles.actionButton} onPress={onAddFood}>
          <LinearGradient
            colors={['#4CAF50', '#45A049']}
            style={styles.actionGradient}
          >
            <Text style={styles.actionIcon}>🍎</Text>
            <Text style={styles.actionText}>Add Food</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => {
            // Log water intake
            Alert.alert('Water Logged', 'Added 250ml of water');
          }}
        >
          <LinearGradient
            colors={['#2196F3', '#1976D2']}
            style={styles.actionGradient}
          >
            <Text style={styles.actionIcon}>💧</Text>
            <Text style={styles.actionText}>Log Water</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => {
            // Quick calorie burn update
            dispatch(updateCurrentDayCalories(100));
            Alert.alert('Exercise Logged', 'Added 100 calories burned');
          }}
        >
          <LinearGradient
            colors={['#FF9800', '#F57C00']}
            style={styles.actionGradient}
          >
            <Text style={styles.actionIcon}>🔥</Text>
            <Text style={styles.actionText}>Log Exercise</Text>
          </LinearGradient>
        </TouchableOpacity>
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
    marginBottom: 5,
  },
  headerDate: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  calorieSection: {
    margin: 20,
  },
  calorieCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  calorieHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  calorieSectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  addButton: {
    backgroundColor: '#667eea',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  calorieProgress: {
    alignItems: 'center',
    marginBottom: 20,
  },
  calorieCenter: {
    alignItems: 'center',
  },
  calorieValue: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  calorieLabel: {
    fontSize: 14,
    color: '#6C757D',
    marginTop: 2,
  },
  calorieStatus: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 5,
  },
  calorieBreakdown: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  breakdownItem: {
    alignItems: 'center',
    flex: 1,
  },
  breakdownValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  breakdownLabel: {
    fontSize: 12,
    color: '#6C757D',
    marginTop: 2,
  },
  breakdownDivider: {
    width: 1,
    height: 30,
    backgroundColor: '#E9ECEF',
  },
  macroSection: {
    margin: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  macroCards: {
    marginBottom: 20,
  },
  macroCard: {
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
  macroName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  macroProgress: {
    alignItems: 'flex-end',
  },
  macroProgressBar: {
    width: '100%',
    height: 8,
    backgroundColor: '#E9ECEF',
    borderRadius: 4,
    marginBottom: 5,
  },
  macroProgressFill: {
    height: '100%',
    borderRadius: 4,
  },
  macroValue: {
    fontSize: 14,
    color: '#6C757D',
  },
  chartContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  chart: {
    borderRadius: 10,
  },
  mealsSection: {
    margin: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  viewAllText: {
    color: '#667eea',
    fontSize: 14,
    fontWeight: '600',
  },
  mealCard: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  mealHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  mealTime: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#667eea',
  },
  mealCalories: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  mealName: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
  },
  mealMacros: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  mealMacro: {
    fontSize: 12,
    color: '#6C757D',
  },
  emptyMeals: {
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
  emptyMealsText: {
    fontSize: 16,
    color: '#6C757D',
    marginBottom: 15,
  },
  addMealButton: {
    backgroundColor: '#667eea',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  addMealButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  trendSection: {
    margin: 20,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    margin: 20,
  },
  actionButton: {
    flex: 1,
    marginHorizontal: 5,
  },
  actionGradient: {
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
  },
  actionIcon: {
    fontSize: 24,
    marginBottom: 5,
  },
  actionText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  bottomSpacing: {
    height: 30,
  },
});