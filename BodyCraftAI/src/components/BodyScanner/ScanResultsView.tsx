import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LineChart, PieChart } from 'react-native-chart-kit';
import LinearGradient from 'react-native-linear-gradient';
import { BodyScanResult } from '../../types';

interface ScanResultsViewProps {
  scanResult: BodyScanResult;
  onClose: () => void;
  onStartWorkout: () => void;
}

const { width } = Dimensions.get('window');

export const ScanResultsView: React.FC<ScanResultsViewProps> = ({
  scanResult,
  onClose,
  onStartWorkout,
}) => {
  const bodyCompositionData = [
    {
      name: 'Muscle Mass',
      population: scanResult.muscleMassPercentage,
      color: '#00FF88',
      legendFontColor: '#333',
      legendFontSize: 14,
    },
    {
      name: 'Body Fat',
      population: scanResult.bodyFatPercentage,
      color: '#FF6B6B',
      legendFontColor: '#333',
      legendFontSize: 14,
    },
    {
      name: 'Other',
      population: 100 - scanResult.muscleMassPercentage - scanResult.bodyFatPercentage,
      color: '#4ECDC4',
      legendFontColor: '#333',
      legendFontSize: 14,
    },
  ];

  const fatDistributionData = {
    labels: ['Arms', 'Chest', 'Abdomen', 'Thighs', 'Calves'],
    datasets: [
      {
        data: [
          scanResult.bodyFatDistribution.arms,
          scanResult.bodyFatDistribution.chest,
          scanResult.bodyFatDistribution.abdomen,
          scanResult.bodyFatDistribution.thighs,
          scanResult.bodyFatDistribution.calves,
        ],
      },
    ],
  };

  const chartConfig = {
    backgroundColor: '#1e2923',
    backgroundGradientFrom: '#08130D',
    backgroundGradientTo: '#1e2923',
    color: (opacity = 1) => `rgba(0, 255, 136, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
    strokeWidth: 2,
    barPercentage: 0.5,
    useShadowColorFromDataset: false,
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return '#00FF88';
    if (score >= 60) return '#FFD93D';
    return '#FF6B6B';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    return 'Needs Improvement';
  };

  const overallScore = Math.round(
    (scanResult.muscleMassPercentage * 0.4) + 
    ((100 - scanResult.bodyFatPercentage) * 0.4) + 
    (scanResult.bmr / 30)
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <LinearGradient
        colors={['#00FF88', '#00C9FF']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Body Scan Results</Text>
        <Text style={styles.headerSubtitle}>
          {new Date(scanResult.timestamp).toLocaleDateString()}
        </Text>
      </LinearGradient>

      {/* Overall Score */}
      <View style={styles.scoreContainer}>
        <View style={styles.scoreCircle}>
          <Text style={[styles.scoreNumber, { color: getScoreColor(overallScore) }]}>
            {overallScore}
          </Text>
          <Text style={styles.scoreLabel}>
            {getScoreLabel(overallScore)}
          </Text>
        </View>
        <Text style={styles.scoreDescription}>
          Your overall body composition score based on muscle mass, body fat, and metabolism
        </Text>
      </View>

      {/* Body Composition Chart */}
      <View style={styles.chartContainer}>
        <Text style={styles.chartTitle}>Body Composition</Text>
        <PieChart
          data={bodyCompositionData}
          width={width - 40}
          height={220}
          chartConfig={chartConfig}
          accessor="population"
          backgroundColor="transparent"
          paddingLeft="15"
          absolute
        />
      </View>

      {/* Key Metrics */}
      <View style={styles.metricsContainer}>
        <View style={styles.metricCard}>
          <Text style={styles.metricValue}>
            {scanResult.muscleMassPercentage.toFixed(1)}%
          </Text>
          <Text style={styles.metricLabel}>Muscle Mass</Text>
        </View>
        <View style={styles.metricCard}>
          <Text style={styles.metricValue}>
            {scanResult.bodyFatPercentage.toFixed(1)}%
          </Text>
          <Text style={styles.metricLabel}>Body Fat</Text>
        </View>
        <View style={styles.metricCard}>
          <Text style={styles.metricValue}>
            {scanResult.bmr}
          </Text>
          <Text style={styles.metricLabel}>BMR (cal/day)</Text>
        </View>
      </View>

      {/* Fat Distribution Chart */}
      <View style={styles.chartContainer}>
        <Text style={styles.chartTitle}>Fat Distribution</Text>
        <LineChart
          data={fatDistributionData}
          width={width - 40}
          height={220}
          chartConfig={chartConfig}
          bezier
          style={styles.chart}
        />
      </View>

      {/* Muscle Weaknesses */}
      {scanResult.muscleWeaknesses.length > 0 && (
        <View style={styles.weaknessContainer}>
          <Text style={styles.sectionTitle}>Areas for Improvement</Text>
          {scanResult.muscleWeaknesses.map((weakness, index) => (
            <View key={index} style={styles.weaknessCard}>
              <View style={styles.weaknessHeader}>
                <Text style={styles.weaknessTitle}>{weakness.muscleGroup}</Text>
                <View style={[
                  styles.severityBadge,
                  { backgroundColor: weakness.weaknessLevel === 'severe' ? '#FF6B6B' : 
                                   weakness.weaknessLevel === 'moderate' ? '#FFD93D' : '#00FF88' }
                ]}>
                  <Text style={styles.severityText}>
                    {weakness.weaknessLevel.toUpperCase()}
                  </Text>
                </View>
              </View>
              <View style={styles.recommendationsContainer}>
                {weakness.recommendations.map((rec, recIndex) => (
                  <Text key={recIndex} style={styles.recommendation}>
                    • {rec}
                  </Text>
                ))}
              </View>
            </View>
          ))}
        </View>
      )}

      {/* Body Asymmetries */}
      {scanResult.bodyAsymmetries.length > 0 && (
        <View style={styles.asymmetryContainer}>
          <Text style={styles.sectionTitle}>Posture Analysis</Text>
          {scanResult.bodyAsymmetries.map((asymmetry, index) => (
            <View key={index} style={styles.asymmetryCard}>
              <Text style={styles.asymmetryArea}>{asymmetry.area}</Text>
              <Text style={styles.asymmetryDescription}>
                {asymmetry.description}
              </Text>
              <View style={[
                styles.severityBadge,
                { backgroundColor: asymmetry.severity === 'severe' ? '#FF6B6B' : 
                                 asymmetry.severity === 'moderate' ? '#FFD93D' : '#00FF88' }
              ]}>
                <Text style={styles.severityText}>
                  {asymmetry.severity.toUpperCase()}
                </Text>
              </View>
            </View>
          ))}
        </View>
      )}

      {/* Action Buttons */}
      <View style={styles.actionContainer}>
        <TouchableOpacity
          style={styles.workoutButton}
          onPress={onStartWorkout}
        >
          <LinearGradient
            colors={['#00FF88', '#00C9FF']}
            style={styles.gradientButton}
          >
            <Text style={styles.workoutButtonText}>
              Generate Personalized Workout
            </Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.closeButton}
          onPress={onClose}
        >
          <Text style={styles.closeButtonText}>View Later</Text>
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
  headerSubtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  scoreContainer: {
    alignItems: 'center',
    padding: 30,
    backgroundColor: '#FFFFFF',
    margin: 20,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  scoreCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 8,
    borderColor: '#E9ECEF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  scoreNumber: {
    fontSize: 36,
    fontWeight: 'bold',
  },
  scoreLabel: {
    fontSize: 14,
    color: '#6C757D',
    fontWeight: '600',
  },
  scoreDescription: {
    textAlign: 'center',
    color: '#6C757D',
    fontSize: 16,
    lineHeight: 22,
  },
  chartContainer: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  chartTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    textAlign: 'center',
  },
  chart: {
    borderRadius: 16,
  },
  metricsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginBottom: 20,
  },
  metricCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  metricValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#00FF88',
    marginBottom: 5,
  },
  metricLabel: {
    fontSize: 14,
    color: '#6C757D',
    textAlign: 'center',
  },
  weaknessContainer: {
    margin: 20,
  },
  asymmetryContainer: {
    margin: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  weaknessCard: {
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
  weaknessHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  weaknessTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  severityBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  severityText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  recommendationsContainer: {
    marginTop: 10,
  },
  recommendation: {
    color: '#6C757D',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 5,
  },
  asymmetryCard: {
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
  asymmetryArea: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  asymmetryDescription: {
    color: '#6C757D',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 10,
  },
  actionContainer: {
    margin: 20,
  },
  workoutButton: {
    marginBottom: 15,
  },
  gradientButton: {
    paddingVertical: 18,
    paddingHorizontal: 30,
    borderRadius: 25,
    alignItems: 'center',
  },
  workoutButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  closeButton: {
    backgroundColor: '#E9ECEF',
    paddingVertical: 18,
    paddingHorizontal: 30,
    borderRadius: 25,
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#6C757D',
    fontSize: 16,
    fontWeight: '600',
  },
  bottomSpacing: {
    height: 30,
  },
});