import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MotiView } from 'moti';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '../../constants/theme';

interface ProgressBarProps {
  progress: number; // 0-100
  label?: string;
  showPercentage?: boolean;
  variant?: 'primary' | 'secondary' | 'gradient';
  size?: 'sm' | 'md' | 'lg';
  animate?: boolean;
}

export function ProgressBar({ 
  progress, 
  label,
  showPercentage = true,
  variant = 'primary',
  size = 'md',
  animate = true
}: ProgressBarProps) {
  const clampedProgress = Math.max(0, Math.min(100, progress));
  
  const ProgressFill = variant === 'gradient' ? LinearGradient : View;
  const progressFillProps = variant === 'gradient' 
    ? {
        colors: theme.gradients.primary,
        start: { x: 0, y: 0 },
        end: { x: 1, y: 0 },
      }
    : {};

  return (
    <View style={styles.container}>
      {(label || showPercentage) && (
        <View style={styles.header}>
          {label && <Text style={styles.label}>{label}</Text>}
          {showPercentage && (
            <Text style={styles.percentage}>{Math.round(clampedProgress)}%</Text>
          )}
        </View>
      )}
      
      <View style={[styles.track, styles[`${size}Track`]]}>
        {animate ? (
          <MotiView
            from={{ width: '0%' }}
            animate={{ width: `${clampedProgress}%` }}
            transition={{
              type: 'timing',
              duration: 1000,
              delay: 100,
            }}
            style={styles.fillContainer}
          >
            <ProgressFill 
              style={[
                styles.fill,
                variant !== 'gradient' && styles[variant],
                styles[`${size}Fill`]
              ]}
              {...progressFillProps}
            />
          </MotiView>
        ) : (
          <View style={[styles.fillContainer, { width: `${clampedProgress}%` }]}>
            <ProgressFill 
              style={[
                styles.fill,
                variant !== 'gradient' && styles[variant],
                styles[`${size}Fill`]
              ]}
              {...progressFillProps}
            />
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  
  label: {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.medium,
  },
  
  percentage: {
    color: theme.colors.primary,
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.bold,
  },
  
  track: {
    width: '100%',
    backgroundColor: theme.colors.surfaceLight,
    borderRadius: theme.borderRadius.full,
    overflow: 'hidden',
  },
  
  // Track sizes
  smTrack: {
    height: 4,
  },
  mdTrack: {
    height: 8,
  },
  lgTrack: {
    height: 12,
  },
  
  fillContainer: {
    height: '100%',
    overflow: 'hidden',
  },
  
  fill: {
    height: '100%',
    borderRadius: theme.borderRadius.full,
  },
  
  // Fill sizes (for gradient end caps)
  smFill: {
    borderRadius: 2,
  },
  mdFill: {
    borderRadius: 4,
  },
  lgFill: {
    borderRadius: 6,
  },
  
  // Variants
  primary: {
    backgroundColor: theme.colors.primary,
  },
  secondary: {
    backgroundColor: theme.colors.secondary,
  },
});
