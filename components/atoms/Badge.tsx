import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../../constants/theme';

interface BadgeProps {
  label: string;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
}

export function Badge({ 
  label, 
  variant = 'primary', 
  size = 'md',
  icon 
}: BadgeProps) {
  return (
    <View style={[
      styles.container,
      styles[variant],
      styles[size]
    ]}>
      {icon && <View style={styles.icon}>{icon}</View>}
      <Text style={[
        styles.text,
        styles[`${size}Text`],
        styles[`${variant}Text`]
      ]}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderRadius: theme.borderRadius.full,
  },
  
  icon: {
    marginRight: theme.spacing.xs,
  },
  
  // Sizes
  sm: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
  },
  md: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
  },
  lg: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md - 4,
  },
  
  // Variants
  primary: {
    backgroundColor: theme.colors.primary + '20',
  },
  secondary: {
    backgroundColor: theme.colors.secondary + '20',
  },
  success: {
    backgroundColor: theme.colors.success + '20',
  },
  warning: {
    backgroundColor: theme.colors.warning + '20',
  },
  error: {
    backgroundColor: theme.colors.error + '20',
  },
  info: {
    backgroundColor: theme.colors.info + '20',
  },
  
  // Text
  text: {
    fontFamily: theme.typography.fontFamily.medium,
  },
  smText: {
    fontSize: theme.typography.fontSize.xs,
  },
  mdText: {
    fontSize: theme.typography.fontSize.sm,
  },
  lgText: {
    fontSize: theme.typography.fontSize.md,
  },
  
  primaryText: {
    color: theme.colors.primary,
  },
  secondaryText: {
    color: theme.colors.secondary,
  },
  successText: {
    color: theme.colors.success,
  },
  warningText: {
    color: theme.colors.warning,
  },
  errorText: {
    color: theme.colors.error,
  },
  infoText: {
    color: theme.colors.info,
  },
});
