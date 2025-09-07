import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { MotiView } from 'moti';
import { Card } from '../../components/atoms/Card';
import { ProgressChart } from '../../components/molecules/ProgressChart';
import { useHealthStore } from '../../store/useHealthStore';
import { TrendingUp, Calendar, Target } from 'lucide-react-native';

export default function ProgressScreen() {
  const { achievements } = useHealthStore();
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'year'>('month');

  const weightData = [72.5, 73.1, 72.8, 72.2, 71.9, 71.5, 71.2];
  const weightLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const workoutData = [3, 4, 2, 5, 3, 4, 6];
  const workoutLabels = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7'];

  const periods = [
    { key: 'week', label: 'Week' },
    { key: 'month', label: 'Month' },
    { key: 'year', label: 'Year' },
  ];

  const stats = [
    { label: 'Weight Lost', value: '2.3 kg', change: '-1.2%', icon: <TrendingUp size={20} color="#00ff88" /> },
    { label: 'Workouts', value: '24', change: '+15%', icon: <Calendar size={20} color="#0099ff" /> },
    { label: 'Goals Hit', value: '8/10', change: '+25%', icon: <Target size={20} color="#ff6b35" /> },
  ];

  const unlockedAchievements = achievements.filter(a => a.unlockedAt);

  return (
    <LinearGradient
      colors={['#000000', '#1a1a1a']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header */}
          <MotiView
            from={{ opacity: 0, translateY: -20 }}
            animate={{ opacity: 1, translateY: 0 }}
            style={styles.header}
          >
            <Text style={styles.title}>Progress</Text>
          </MotiView>

          {/* Period Selector */}
          <View style={styles.periodContainer}>
            {periods.map((period, index) => (
              <MotiView
                key={period.key}
                from={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 50 }}
              >
                <TouchableOpacity
                  style={[
                    styles.periodTab,
                    selectedPeriod === period.key && styles.activePeriodTab
                  ]}
                  onPress={() => setSelectedPeriod(period.key as any)}
                >
                  <Text style={[
                    styles.periodText,
                    selectedPeriod === period.key && styles.activePeriodText
                  ]}>
                    {period.label}
                  </Text>
                </TouchableOpacity>
              </MotiView>
            ))}
          </View>

          {/* Stats Cards */}
          <View style={styles.statsGrid}>
            {stats.map((stat, index) => (
              <MotiView
                key={stat.label}
                from={{ opacity: 0, translateY: 20 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ delay: 300 + index * 100 }}
                style={styles.statCard}
              >
                <Card>
                  <View style={styles.statHeader}>
                    {stat.icon}
                    <Text style={styles.statChange}>{stat.change}</Text>
                  </View>
                  <Text style={styles.statValue}>{stat.value}</Text>
                  <Text style={styles.statLabel}>{stat.label}</Text>
                </Card>
              </MotiView>
            ))}
          </View>

          {/* Weight Progress Chart */}
          <MotiView
            from={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 600 }}
          >
            <Card>
              <Text style={styles.chartTitle}>Weight Progress</Text>
              <ProgressChart
                data={weightData}
                labels={weightLabels}
              />
            </Card>
          </MotiView>

          {/* Workout Frequency Chart */}
          <MotiView
            from={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 700 }}
          >
            <Card>
              <Text style={styles.chartTitle}>Weekly Workouts</Text>
              <ProgressChart
                data={workoutData}
                labels={workoutLabels}
              />
            </Card>
          </MotiView>

          {/* Achievements */}
          <Card>
            <Text style={styles.sectionTitle}>Recent Achievements</Text>
            {unlockedAchievements.length > 0 ? (
              unlockedAchievements.slice(0, 3).map((achievement, index) => (
                <MotiView
                  key={achievement.id}
                  from={{ opacity: 0, translateX: -20 }}
                  animate={{ opacity: 1, translateX: 0 }}
                  transition={{ delay: 800 + index * 100 }}
                  style={styles.achievementItem}
                >
                  <Text style={styles.achievementIcon}>{achievement.icon}</Text>
                  <View style={styles.achievementContent}>
                    <Text style={styles.achievementTitle}>{achievement.title}</Text>
                    <Text style={styles.achievementDesc}>{achievement.description}</Text>
                  </View>
                  <Text style={styles.achievementXP}>+{achievement.xp} XP</Text>
                </MotiView>
              ))
            ) : (
              <Text style={styles.noAchievements}>Complete workouts to unlock achievements!</Text>
            )}
          </Card>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: 16,
  },
  header: {
    paddingVertical: 20,
  },
  title: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: 'bold',
  },
  periodContainer: {
    flexDirection: 'row',
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 4,
    marginBottom: 20,
  },
  periodTab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 8,
  },
  activePeriodTab: {
    backgroundColor: '#00ff88',
  },
  periodText: {
    color: '#999',
    fontWeight: '500',
  },
  activePeriodText: {
    color: '#000000',
    fontWeight: 'bold',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    minWidth: '30%',
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  statChange: {
    color: '#00ff88',
    fontSize: 12,
    fontWeight: '600',
  },
  statValue: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  statLabel: {
    color: '#999',
    fontSize: 12,
    marginTop: 4,
  },
  chartTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  sectionTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  achievementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  achievementIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  achievementContent: {
    flex: 1,
  },
  achievementTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  achievementDesc: {
    color: '#999',
    fontSize: 14,
  },
  achievementXP: {
    color: '#00ff88',
    fontSize: 14,
    fontWeight: 'bold',
  },
  noAchievements: {
    color: '#999',
    fontSize: 14,
    textAlign: 'center',
    fontStyle: 'italic',
  },
});