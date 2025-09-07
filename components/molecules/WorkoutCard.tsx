import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MotiView } from 'moti';
import { Card } from '../atoms/Card';
import { WorkoutPlan } from '../../types';
import { Clock, Target, Zap } from 'lucide-react-native';

interface WorkoutCardProps {
  workout: WorkoutPlan;
  onPress: () => void;
}

export function WorkoutCard({ workout, onPress }: WorkoutCardProps) {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return '#00ff88';
      case 'intermediate':
        return '#0099ff';
      case 'advanced':
        return '#ff6b35';
      default:
        return '#00ff88';
    }
  };

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <Card variant="gradient">
        <View style={styles.header}>
          <Text style={styles.title}>{workout.name}</Text>
          <View style={[
            styles.difficultyBadge,
            { backgroundColor: getDifficultyColor(workout.difficulty) }
          ]}>
            <Text style={styles.difficultyText}>{workout.difficulty}</Text>
          </View>
        </View>
        
        <Text style={styles.description}>{workout.description}</Text>
        
        <View style={styles.stats}>
          <View style={styles.stat}>
            <Clock size={16} color="#666" />
            <Text style={styles.statText}>{workout.duration} min</Text>
          </View>
          <View style={styles.stat}>
            <Target size={16} color="#666" />
            <Text style={styles.statText}>{workout.exercises.length} exercises</Text>
          </View>
          <View style={styles.stat}>
            <Zap size={16} color="#666" />
            <Text style={styles.statText}>{workout.category}</Text>
          </View>
        </View>

        <MotiView
          from={{ scale: 1 }}
          animate={{ scale: 1.05 }}
          transition={{
            type: 'timing',
            duration: 200,
            repeatReverse: false,
          }}
          style={styles.startButton}
        >
          <Text style={styles.startButtonText}>Start Workout</Text>
        </MotiView>
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
    flex: 1,
  },
  difficultyBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
  },
  difficultyText: {
    color: '#000000',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  description: {
    color: '#ccc',
    fontSize: 14,
    marginBottom: 16,
    lineHeight: 20,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    color: '#999',
    fontSize: 12,
  },
  startButton: {
    backgroundColor: '#00ff88',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  startButtonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: 'bold',
  },
});