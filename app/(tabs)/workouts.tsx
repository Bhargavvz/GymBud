import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { MotiView } from 'moti';
import { WorkoutCard } from '../../components/molecules/WorkoutCard';
import { useWorkoutStore } from '../../store/useWorkoutStore';
import { Plus, Search } from 'lucide-react-native';

export default function WorkoutsScreen() {
  const { workoutPlans, startWorkout } = useWorkoutStore();
  const [activeTab, setActiveTab] = useState<'predefined' | 'custom' | 'history'>('predefined');

  const tabs = [
    { key: 'predefined', label: 'Predefined' },
    { key: 'custom', label: 'Custom' },
    { key: 'history', label: 'History' },
  ];

  const handleStartWorkout = (workoutId: string) => {
    startWorkout(workoutId);
    // Navigate to workout session screen
  };

  return (
    <LinearGradient
      colors={['#000000', '#1a1a1a']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <MotiView
          from={{ opacity: 0, translateY: -20 }}
          animate={{ opacity: 1, translateY: 0 }}
          style={styles.header}
        >
          <Text style={styles.title}>Workouts</Text>
          <TouchableOpacity style={styles.searchButton}>
            <Search size={24} color="#00ff88" />
          </TouchableOpacity>
        </MotiView>

        {/* Tab Navigation */}
        <View style={styles.tabContainer}>
          {tabs.map((tab, index) => (
            <MotiView
              key={tab.key}
              from={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 100 }}
            >
              <TouchableOpacity
                style={[
                  styles.tab,
                  activeTab === tab.key && styles.activeTab
                ]}
                onPress={() => setActiveTab(tab.key as any)}
              >
                <Text style={[
                  styles.tabText,
                  activeTab === tab.key && styles.activeTabText
                ]}>
                  {tab.label}
                </Text>
              </TouchableOpacity>
            </MotiView>
          ))}
        </View>

        {/* Content */}
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {activeTab === 'predefined' && (
            <MotiView
              from={{ opacity: 0, translateX: -20 }}
              animate={{ opacity: 1, translateX: 0 }}
              transition={{ delay: 300 }}
            >
              {workoutPlans.map((workout, index) => (
                <MotiView
                  key={workout.id}
                  from={{ opacity: 0, translateY: 20 }}
                  animate={{ opacity: 1, translateY: 0 }}
                  transition={{ delay: 400 + index * 100 }}
                >
                  <WorkoutCard
                    workout={workout}
                    onPress={() => handleStartWorkout(workout.id)}
                  />
                </MotiView>
              ))}
            </MotiView>
          )}

          {activeTab === 'custom' && (
            <MotiView
              from={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 300 }}
              style={styles.emptyState}
            >
              <Plus size={48} color="#666" />
              <Text style={styles.emptyTitle}>Create Your First Custom Workout</Text>
              <Text style={styles.emptySubtitle}>
                Build personalized routines tailored to your goals
              </Text>
              <TouchableOpacity style={styles.createButton}>
                <LinearGradient
                  colors={['#00ff88', '#00cc70']}
                  style={styles.createButtonGradient}
                >
                  <Plus size={20} color="#000" />
                  <Text style={styles.createButtonText}>Create Workout</Text>
                </LinearGradient>
              </TouchableOpacity>
            </MotiView>
          )}

          {activeTab === 'history' && (
            <MotiView
              from={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 300 }}
              style={styles.emptyState}
            >
              <Text style={styles.emptyTitle}>No Workout History Yet</Text>
              <Text style={styles.emptySubtitle}>
                Complete your first workout to see it here
              </Text>
            </MotiView>
          )}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
  },
  title: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: 'bold',
  },
  searchButton: {
    padding: 8,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 4,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: '#00ff88',
  },
  tabText: {
    color: '#999',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#000000',
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 16,
    textAlign: 'center',
  },
  emptySubtitle: {
    color: '#999',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 24,
  },
  createButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  createButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    gap: 8,
  },
  createButtonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: 'bold',
  },
});