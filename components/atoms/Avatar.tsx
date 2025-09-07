import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '../../constants/theme';

interface AvatarProps {
  source?: string;
  name?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  badge?: React.ReactNode;
  online?: boolean;
}

export function Avatar({ 
  source, 
  name = '',
  size = 'md',
  badge,
  online
}: AvatarProps) {
  const getInitials = () => {
    const names = name.trim().split(' ');
    return names.length > 1 
      ? `${names[0][0]}${names[names.length - 1][0]}`
      : name.slice(0, 2).toUpperCase();
  };

  const sizeMap = {
    xs: 32,
    sm: 40,
    md: 48,
    lg: 64,
    xl: 80,
  };

  const avatarSize = sizeMap[size];

  return (
    <View style={[styles.container, { width: avatarSize, height: avatarSize }]}>
      {source ? (
        <Image
          source={{ uri: source }}
          style={[styles.image, { width: avatarSize, height: avatarSize }]}
        />
      ) : (
        <LinearGradient
          colors={theme.gradients.primary}
          style={[styles.gradient, { width: avatarSize, height: avatarSize }]}
        >
          <Text style={[styles.initials, styles[`${size}Text`]]}>
            {getInitials()}
          </Text>
        </LinearGradient>
      )}
      
      {online && (
        <View style={[
          styles.onlineIndicator,
          { 
            width: avatarSize * 0.25, 
            height: avatarSize * 0.25,
            borderWidth: avatarSize * 0.05,
          }
        ]} />
      )}
      
      {badge && (
        <View style={[styles.badge, styles[`${size}Badge`]]}>
          {badge}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  
  image: {
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.surface,
  },
  
  gradient: {
    borderRadius: theme.borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  initials: {
    color: theme.colors.textInverse,
    fontFamily: theme.typography.fontFamily.bold,
  },
  
  // Text sizes
  xsText: {
    fontSize: theme.typography.fontSize.xs,
  },
  smText: {
    fontSize: theme.typography.fontSize.sm,
  },
  mdText: {
    fontSize: theme.typography.fontSize.md,
  },
  lgText: {
    fontSize: theme.typography.fontSize.xl,
  },
  xlText: {
    fontSize: theme.typography.fontSize['2xl'],
  },
  
  onlineIndicator: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: theme.colors.success,
    borderRadius: theme.borderRadius.full,
    borderColor: theme.colors.background,
  },
  
  badge: {
    position: 'absolute',
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  // Badge positions
  xsBadge: {
    top: -4,
    right: -4,
    minWidth: 16,
    minHeight: 16,
  },
  smBadge: {
    top: -4,
    right: -4,
    minWidth: 20,
    minHeight: 20,
  },
  mdBadge: {
    top: -6,
    right: -6,
    minWidth: 24,
    minHeight: 24,
  },
  lgBadge: {
    top: -8,
    right: -8,
    minWidth: 28,
    minHeight: 28,
  },
  xlBadge: {
    top: -10,
    right: -10,
    minWidth: 32,
    minHeight: 32,
  },
});
