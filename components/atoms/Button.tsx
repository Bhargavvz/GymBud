import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, View } from 'react-native';
import { MotiView } from 'moti';
import { theme } from '../../constants/theme';
import { LinearGradient } from 'expo-linear-gradient';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'gradient' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
}

export function Button({ 
  title, 
  onPress, 
  variant = 'primary', 
  size = 'md', 
  disabled = false,
  loading = false,
  icon,
  iconPosition = 'left',
  fullWidth = false
}: ButtonProps) {
  const isDisabled = disabled || loading;
  
  const getButtonContent = () => {
    const content = (
      <>
        {loading ? (
          <ActivityIndicator 
            size="small" 
            color={variant === 'primary' ? theme.colors.textInverse : theme.colors.primary}
          />
        ) : (
          <>
            {icon && iconPosition === 'left' && <View style={styles.iconContainer}>{icon}</View>}
            <Text style={[
              styles.text,
              styles[`${size}Text`],
              variant === 'primary' && styles.primaryText,
              variant === 'secondary' && styles.secondaryText,
              variant === 'outline' && styles.outlineText,
              variant === 'gradient' && styles.gradientText,
              variant === 'ghost' && styles.ghostText,
            ]}>
              {title}
            </Text>
            {icon && iconPosition === 'right' && <View style={styles.iconContainer}>{icon}</View>}
          </>
        )}
      </>
    );

    if (variant === 'gradient') {
      return (
        <LinearGradient
          colors={theme.gradients.primary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[
            styles.button,
            styles[size],
            styles.gradient,
            fullWidth && styles.fullWidth,
            isDisabled && styles.disabled
          ]}
        >
          {content}
        </LinearGradient>
      );
    }

    return content;
  };

  const ButtonWrapper = variant === 'gradient' ? View : TouchableOpacity;
  const wrapperProps = variant === 'gradient' ? {} : {
    style: [
      styles.button,
      styles[size],
      variant === 'primary' && styles.primary,
      variant === 'secondary' && styles.secondary,
      variant === 'outline' && styles.outline,
      variant === 'ghost' && styles.ghost,
      fullWidth && styles.fullWidth,
      isDisabled && styles.disabled
    ],
    onPress: isDisabled ? undefined : onPress,
    disabled: isDisabled,
    activeOpacity: 0.7
  };

  return (
    <MotiView
      animate={{
        scale: isDisabled ? 0.95 : 1,
        opacity: isDisabled ? 0.6 : 1,
      }}
      transition={{
        type: 'timing',
        duration: 150,
      }}
      style={fullWidth && styles.fullWidthContainer}
    >
      {variant === 'gradient' ? (
        <TouchableOpacity
          onPress={isDisabled ? undefined : onPress}
          disabled={isDisabled}
          activeOpacity={0.7}
          style={fullWidth && styles.fullWidth}
        >
          {getButtonContent()}
        </TouchableOpacity>
      ) : (
        <ButtonWrapper {...wrapperProps}>
          {getButtonContent()}
        </ButtonWrapper>
      )}
    </MotiView>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.borderRadius.lg,
    gap: theme.spacing.sm,
    ...theme.shadows.md,
  },
  
  fullWidth: {
    width: '100%',
  },
  
  fullWidthContainer: {
    width: '100%',
  },
  
  disabled: {
    opacity: 0.6,
  },
  
  iconContainer: {
    marginHorizontal: 4,
  },
  
  // Sizes
  sm: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
  },
  md: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md - 4,
  },
  lg: {
    paddingHorizontal: theme.spacing.xl,
    paddingVertical: theme.spacing.md,
  },
  xl: {
    paddingHorizontal: theme.spacing['2xl'],
    paddingVertical: theme.spacing.lg - 4,
  },

  // Variants
  primary: {
    backgroundColor: theme.colors.primary,
  },
  secondary: {
    backgroundColor: theme.colors.surfaceLight,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: theme.colors.primary,
  },
  gradient: {
    overflow: 'hidden',
  },
  ghost: {
    backgroundColor: 'transparent',
  },

  // Text styles
  text: {
    fontFamily: theme.typography.fontFamily.medium,
    textAlign: 'center',
  },
  smText: {
    fontSize: theme.typography.fontSize.sm,
  },
  mdText: {
    fontSize: theme.typography.fontSize.md,
  },
  lgText: {
    fontSize: theme.typography.fontSize.lg,
  },
  xlText: {
    fontSize: theme.typography.fontSize.xl,
  },
  primaryText: {
    color: theme.colors.textInverse,
  },
  secondaryText: {
    color: theme.colors.text,
  },
  outlineText: {
    color: theme.colors.primary,
  },
  gradientText: {
    color: theme.colors.text,
  },
  ghostText: {
    color: theme.colors.primary,
  },
});
