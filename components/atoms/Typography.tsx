import React from 'react';
import { Text, StyleSheet, TextProps } from 'react-native';
import { theme } from '../../constants/theme';

interface TypographyProps extends TextProps {
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'body1' | 'body2' | 'caption' | 'overline';
  color?: keyof typeof theme.colors;
  weight?: 'regular' | 'medium' | 'bold';
  align?: 'left' | 'center' | 'right';
  children: React.ReactNode;
}

export function Typography({
  variant = 'body1',
  color = 'text',
  weight = 'regular',
  align = 'left',
  style,
  children,
  ...props
}: TypographyProps) {
  return (
    <Text
      style={[
        styles.base,
        styles[variant],
        styles[weight],
        { color: theme.colors[color], textAlign: align },
        style,
      ]}
      {...props}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  base: {
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  
  // Variants
  h1: {
    fontSize: theme.typography.fontSize['5xl'],
    lineHeight: theme.typography.fontSize['5xl'] * theme.typography.lineHeight.tight,
    letterSpacing: theme.typography.letterSpacing.tight,
  },
  h2: {
    fontSize: theme.typography.fontSize['4xl'],
    lineHeight: theme.typography.fontSize['4xl'] * theme.typography.lineHeight.tight,
    letterSpacing: theme.typography.letterSpacing.tight,
  },
  h3: {
    fontSize: theme.typography.fontSize['3xl'],
    lineHeight: theme.typography.fontSize['3xl'] * theme.typography.lineHeight.normal,
  },
  h4: {
    fontSize: theme.typography.fontSize['2xl'],
    lineHeight: theme.typography.fontSize['2xl'] * theme.typography.lineHeight.normal,
  },
  body1: {
    fontSize: theme.typography.fontSize.md,
    lineHeight: theme.typography.fontSize.md * theme.typography.lineHeight.normal,
  },
  body2: {
    fontSize: theme.typography.fontSize.sm,
    lineHeight: theme.typography.fontSize.sm * theme.typography.lineHeight.normal,
  },
  caption: {
    fontSize: theme.typography.fontSize.xs,
    lineHeight: theme.typography.fontSize.xs * theme.typography.lineHeight.normal,
  },
  overline: {
    fontSize: theme.typography.fontSize.xs,
    lineHeight: theme.typography.fontSize.xs * theme.typography.lineHeight.normal,
    letterSpacing: theme.typography.letterSpacing.wide,
    textTransform: 'uppercase',
  },

  // Weights
  regular: {
    fontFamily: theme.typography.fontFamily.regular,
  },
  medium: {
    fontFamily: theme.typography.fontFamily.medium,
  },
  bold: {
    fontFamily: theme.typography.fontFamily.bold,
  },
});
