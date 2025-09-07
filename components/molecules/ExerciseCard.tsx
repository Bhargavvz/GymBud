import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Play, Clock, Zap, ChevronRight } from 'lucide-react-native';
import { theme } from '../../constants/theme';
import { Card } from '../atoms/Card';
import { Badge } from '../atoms/Badge';
import { Exercise } from '../../types';

interface ExerciseCardProps {
  exercise: Exercise;
  onPress?: () => void;
  showDetails?: boolean;
  isCompleted?: boolean;
}

export function ExerciseCard({ 
  exercise, 
  onPress,
  showDetails = true,
  isCompleted = false
}: ExerciseCardProps) {
  const difficultyColors = {
    beginner: theme.colors.success,
    intermediate: theme.colors.warning,
    advanced: theme.colors.error,
  };

  return (
    <Card 
      variant="outlined" 
      onPress={onPress}
      style={isCompleted && styles.completed}
    >
      <View style={styles.container}>
        <View style={styles.imageContainer}>
          {exercise.gifUrl ? (
            <Image 
              source={{ uri: exercise.gifUrl }} 
              style={styles.image}
              resizeMode="cover"
            />
          ) : (
            <View style={styles.placeholderImage}>
              <Zap size={32} color={theme.colors.primary} />
            </View>
          )}
          <TouchableOpacity style={styles.playButton}>
            <Play size={16} color={theme.colors.textInverse} fill={theme.colors.textInverse} />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title} numberOfLines={2}>
              {exercise.name}
            </Text>
            {onPress && <ChevronRight size={20} color={theme.colors.textMuted} />}
          </View>

          {showDetails && (
            <>
              <View style={styles.tags}>
                {exercise.muscleGroups.slice(0, 2).map((muscle, index) => (
                  <Badge
                    key={index}
                    label={muscle}
                    variant="secondary"
                    size="sm"
                  />
                ))}
                {exercise.muscleGroups.length > 2 && (
                  <Text style={styles.moreText}>
                    +{exercise.muscleGroups.length - 2}
                  </Text>
                )}
              </View>

              <View style={styles.info}>
                <View style={styles.infoItem}>
                  <Zap size={14} color={theme.colors.textMuted} />
                  <Text style={styles.infoText}>{exercise.equipment}</Text>
                </View>
                {exercise.duration && (
                  <View style={styles.infoItem}>
                    <Clock size={14} color={theme.colors.textMuted} />
                    <Text style={styles.infoText}>{exercise.duration} min</Text>
                  </View>
                )}
              </View>
            </>
          )}
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
  
  completed: {
    opacity: 0.7,
  },
  
  imageContainer: {
    width: 80,
    height: 80,
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
    backgroundColor: theme.colors.surface,
    position: 'relative',
  },
  
  image: {
    width: '100%',
    height: '100%',
  },
  
  placeholderImage: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.surfaceLight,
  },
  
  playButton: {
    position: 'absolute',
    bottom: theme.spacing.sm,
    right: theme.spacing.sm,
    width: 28,
    height: 28,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.sm,
  },
  
  content: {
    flex: 1,
    justifyContent: 'space-between',
  },
  
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
  },
  
  title: {
    flex: 1,
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.medium,
    color: theme.colors.text,
    lineHeight: theme.typography.fontSize.md * 1.3,
  },
  
  tags: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
    marginTop: theme.spacing.sm,
  },
  
  moreText: {
    fontSize: theme.typography.fontSize.xs,
    color: theme.colors.textMuted,
    marginLeft: theme.spacing.xs,
  },
  
  info: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
    marginTop: theme.spacing.sm,
  },
  
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  
  infoText: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.textMuted,
  },
});
