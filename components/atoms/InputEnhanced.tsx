import React, { useState } from 'react';
import { TextInput, View, Text, StyleSheet, TouchableOpacity, TextInputProps } from 'react-native';
import { MotiView } from 'moti';
import { Eye, EyeOff } from 'lucide-react-native';
import { theme } from '../../constants/theme';

interface InputProps extends Omit<TextInputProps, 'value' | 'onChangeText'> {
  label?: string;
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  error?: string;
  success?: boolean;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  variant?: 'default' | 'filled' | 'outlined';
  size?: 'sm' | 'md' | 'lg';
  containerStyle?: any;
}

export function Input({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  error,
  success,
  helperText,
  editable = true,
  leftIcon,
  rightIcon,
  variant = 'default',
  size = 'md',
  containerStyle,
  ...textInputProps
}: InputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  
  const isSecure = secureTextEntry && !showPassword;
  
  return (
    <MotiView
      animate={{
        translateX: error ? [-2, 2, -2, 2, 0] : 0,
      }}
      transition={{
        type: 'timing',
        duration: 100,
        loop: error ? 1 : 0,
      }}
      style={[styles.container, containerStyle]}
    >
      {label && <Text style={styles.label}>{label}</Text>}
      <MotiView
        animate={{
          borderColor: isFocused 
            ? theme.colors.primary 
            : error 
            ? theme.colors.error 
            : success 
            ? theme.colors.success 
            : theme.colors.border,
          shadowOpacity: isFocused ? 0.1 : 0,
        }}
        transition={{
          type: 'timing',
          duration: theme.animation.timing.fast,
        }}
        style={[
          styles.inputContainer,
          styles[size],
          variant === 'filled' && styles.filled,
          variant === 'outlined' && styles.outlined,
          !editable && styles.disabled,
          isFocused && styles.focused,
          error && styles.inputError,
          success && styles.inputSuccess,
          {
            shadowColor: theme.colors.primary,
            shadowOffset: { width: 0, height: 2 },
            shadowRadius: 8,
          }
        ]}
      >
        {leftIcon && <View style={styles.iconLeft}>{leftIcon}</View>}
        <TextInput
          style={[
            styles.input,
            styles[`${size}Input`],
            leftIcon && styles.inputWithLeftIcon,
            (rightIcon || secureTextEntry) && styles.inputWithRightIcon,
          ]}
          placeholder={placeholder}
          placeholderTextColor={theme.colors.textMuted}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={isSecure}
          editable={editable}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...textInputProps}
        />
        {secureTextEntry ? (
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            style={styles.iconRight}
          >
            {showPassword ? (
              <EyeOff size={20} color={theme.colors.textMuted} />
            ) : (
              <Eye size={20} color={theme.colors.textMuted} />
            )}
          </TouchableOpacity>
        ) : rightIcon ? (
          <View style={styles.iconRight}>{rightIcon}</View>
        ) : null}
      </MotiView>
      {(error || helperText) && (
        <Text style={[styles.helperText, error && styles.errorText]}>
          {error || helperText}
        </Text>
      )}
    </MotiView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: theme.spacing.sm,
  },
  label: {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.medium,
    marginBottom: theme.spacing.sm,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
    overflow: 'hidden',
  },
  
  // Variants
  filled: {
    backgroundColor: theme.colors.surfaceLight,
    borderWidth: 0,
  },
  outlined: {
    backgroundColor: 'transparent',
    borderWidth: 2,
  },
  
  // States
  focused: {
    borderColor: theme.colors.primary,
  },
  disabled: {
    opacity: 0.5,
    backgroundColor: theme.colors.surface,
  },
  inputError: {
    borderColor: theme.colors.error,
  },
  inputSuccess: {
    borderColor: theme.colors.success,
  },
  
  // Sizes
  sm: {
    height: 40,
  },
  md: {
    height: 48,
  },
  lg: {
    height: 56,
  },
  
  input: {
    flex: 1,
    color: theme.colors.text,
    fontFamily: theme.typography.fontFamily.regular,
  },
  
  smInput: {
    fontSize: theme.typography.fontSize.sm,
    paddingHorizontal: theme.spacing.md,
  },
  mdInput: {
    fontSize: theme.typography.fontSize.md,
    paddingHorizontal: theme.spacing.md,
  },
  lgInput: {
    fontSize: theme.typography.fontSize.lg,
    paddingHorizontal: theme.spacing.lg,
  },
  
  inputWithLeftIcon: {
    paddingLeft: theme.spacing.xs,
  },
  inputWithRightIcon: {
    paddingRight: theme.spacing.xs,
  },
  
  iconLeft: {
    marginLeft: theme.spacing.md,
  },
  iconRight: {
    marginRight: theme.spacing.md,
  },
  
  helperText: {
    color: theme.colors.textMuted,
    fontSize: theme.typography.fontSize.xs,
    marginTop: theme.spacing.xs,
    marginLeft: theme.spacing.xs,
  },
  errorText: {
    color: theme.colors.error,
  },
});
