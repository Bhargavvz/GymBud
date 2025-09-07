import React from 'react';
import { StyleSheet, ViewStyle, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MotiView } from 'moti';
import { theme } from '../../constants/theme';

interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'outlined' | 'elevated' | 'gradient' | 'glass';
  onPress?: () => void;
  style?: ViewStyle;
  animate?: boolean;
  glow?: boolean;
}

export function Card({ 
  children, 
  variant = 'default', 
  onPress,
  style,
  animate = true,
  glow = false
}: CardProps) {
  const content = () => {
    switch (variant) {
      case 'gradient':
        return (
          <LinearGradient
            colors={theme.gradients.surface}
            style={styles.gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            {children}
          </LinearGradient>
        );
        
      case 'glass':
        return (
          <View style={styles.glass}>
            <View style={styles.glassOverlay}>
              {children}
            </View>
          </View>
        );
        
      default:
        return children;
    }
  };

  const cardStyle = [
    styles.container,
    variant === 'default' && styles.default,
    variant === 'outlined' && styles.outlined,
    variant === 'elevated' && styles.elevated,
    variant === 'glass' && styles.glassContainer,
    glow && styles.glow,
    style
  ];

  const CardWrapper = onPress ? TouchableOpacity : View;
  const wrapperProps = onPress ? { onPress, activeOpacity: 0.8 } : {};

  if (animate) {
    return (
      <MotiView
        from={{
          opacity: 0,
          scale: 0.95,
          translateY: 10,
        }}
        animate={{
          opacity: 1,
          scale: 1,
          translateY: 0,
        }}
        transition={{
          type: 'timing',
          duration: theme.animation.timing.normal,
        }}
      >
        <CardWrapper style={cardStyle} {...wrapperProps}>
          {content()}
        </CardWrapper>
      </MotiView>
    );
  }

  return (
    <CardWrapper style={cardStyle} {...wrapperProps}>
      {content()}
    </CardWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: theme.borderRadius.xl,
    marginVertical: theme.spacing.sm,
  },
  
  default: {
    backgroundColor: theme.colors.surfaceLight,
    padding: theme.spacing.md,
    ...theme.shadows.md,
  },
  
  outlined: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.md,
  },
  
  elevated: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    ...theme.shadows.lg,
  },
  
  glassContainer: {
    overflow: 'hidden',
  },
  
  glass: {
    backgroundColor: theme.colors.surfaceLight + '40',
    backdropFilter: 'blur(10px)',
    padding: theme.spacing.md,
  },
  
  glassOverlay: {
    backgroundColor: 'transparent',
  },
  
  gradient: {
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.xl,
  },
  
  glow: {
    ...theme.shadows.glow,
  },
});
