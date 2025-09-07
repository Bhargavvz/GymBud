import React from 'react';
import { View, StyleSheet, ViewProps } from 'react-native';
import { MotiView } from 'moti';
import { theme } from '../../constants/theme';

interface ContainerProps extends ViewProps {
  padding?: keyof typeof theme.spacing;
  margin?: keyof typeof theme.spacing;
  paddingHorizontal?: keyof typeof theme.spacing;
  paddingVertical?: keyof typeof theme.spacing;
  marginHorizontal?: keyof typeof theme.spacing;
  marginVertical?: keyof typeof theme.spacing;
  backgroundColor?: keyof typeof theme.colors;
  borderRadius?: keyof typeof theme.borderRadius;
  animated?: boolean;
  animationDelay?: number;
  children: React.ReactNode;
}

export function Container({
  padding,
  margin,
  paddingHorizontal,
  paddingVertical,
  marginHorizontal,
  marginVertical,
  backgroundColor,
  borderRadius,
  animated = false,
  animationDelay = 0,
  style,
  children,
  ...props
}: ContainerProps) {
  const containerStyle = [
    padding && { padding: theme.spacing[padding] },
    margin && { margin: theme.spacing[margin] },
    paddingHorizontal && { paddingHorizontal: theme.spacing[paddingHorizontal] },
    paddingVertical && { paddingVertical: theme.spacing[paddingVertical] },
    marginHorizontal && { marginHorizontal: theme.spacing[marginHorizontal] },
    marginVertical && { marginVertical: theme.spacing[marginVertical] },
    backgroundColor && { backgroundColor: theme.colors[backgroundColor] },
    borderRadius && { borderRadius: theme.borderRadius[borderRadius] },
    style,
  ];

  if (animated) {
    return (
      <MotiView
        from={{ opacity: 0, translateY: 20 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ delay: animationDelay }}
        style={containerStyle}
        {...props}
      >
        {children}
      </MotiView>
    );
  }

  return (
    <View style={containerStyle} {...props}>
      {children}
    </View>
  );
}
