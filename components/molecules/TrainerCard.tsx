import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Star, Award, Instagram } from 'lucide-react-native';
import { theme } from '../../constants/theme';
import { Card } from '../atoms/Card';
import { Avatar } from '../atoms/Avatar';
import { Badge } from '../atoms/Badge';
import { Trainer } from '../../types';
import { LinearGradient } from 'expo-linear-gradient';

interface TrainerCardProps {
  trainer: Trainer;
  onPress?: () => void;
  onBook?: () => void;
  variant?: 'compact' | 'full';
}

export function TrainerCard({ 
  trainer, 
  onPress,
  onBook,
  variant = 'full'
}: TrainerCardProps) {
  if (variant === 'compact') {
    return (
      <TouchableOpacity onPress={onPress} style={styles.compactContainer}>
        <Avatar 
          source={trainer.photo} 
          name={trainer.name} 
          size="lg"
        />
        <Text style={styles.compactName} numberOfLines={1}>
          {trainer.name.split(' ')[0]}
        </Text>
        <View style={styles.compactRating}>
          <Star size={12} color={theme.colors.warning} fill={theme.colors.warning} />
          <Text style={styles.compactRatingText}>{trainer.rating.toFixed(1)}</Text>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <Card variant="elevated" onPress={onPress}>
      <View style={styles.header}>
        <Avatar 
          source={trainer.photo} 
          name={trainer.name} 
          size="xl"
        />
        <LinearGradient
          colors={['transparent', theme.colors.background]}
          style={styles.gradient}
        />
      </View>

      <View style={styles.content}>
        <View style={styles.nameRow}>
          <Text style={styles.name}>{trainer.name}</Text>
          {trainer.instagramHandle && (
            <TouchableOpacity style={styles.socialIcon}>
              <Instagram size={20} color={theme.colors.textMuted} />
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Star size={16} color={theme.colors.warning} fill={theme.colors.warning} />
            <Text style={styles.statText}>{trainer.rating.toFixed(1)}</Text>
            <Text style={styles.statLabel}>({trainer.reviewCount})</Text>
          </View>
          
          <View style={styles.stat}>
            <Award size={16} color={theme.colors.primary} />
            <Text style={styles.statText}>{trainer.yearsExperience}+ years</Text>
          </View>
        </View>

        <Text style={styles.bio} numberOfLines={2}>
          {trainer.bio}
        </Text>

        <View style={styles.specialties}>
          {trainer.specialties.slice(0, 3).map((specialty, index) => (
            <Badge
              key={index}
              label={specialty}
              variant="primary"
              size="sm"
            />
          ))}
          {trainer.specialties.length > 3 && (
            <Text style={styles.moreSpecialties}>
              +{trainer.specialties.length - 3} more
            </Text>
          )}
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  // Compact variant
  compactContainer: {
    alignItems: 'center',
    padding: theme.spacing.sm,
  },
  
  compactName: {
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.medium,
    color: theme.colors.text,
    marginTop: theme.spacing.xs,
  },
  
  compactRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    marginTop: 2,
  },
  
  compactRatingText: {
    fontSize: theme.typography.fontSize.xs,
    color: theme.colors.textSecondary,
  },
  
  // Full variant
  header: {
    height: 120,
    marginTop: -theme.spacing.md,
    marginHorizontal: -theme.spacing.md,
    marginBottom: theme.spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.surface,
    position: 'relative',
    overflow: 'hidden',
  },
  
  gradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 40,
  },
  
  content: {
    gap: theme.spacing.md,
  },
  
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  
  name: {
    fontSize: theme.typography.fontSize.xl,
    fontFamily: theme.typography.fontFamily.bold,
    color: theme.colors.text,
  },
  
  socialIcon: {
    width: 36,
    height: 36,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.lg,
  },
  
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  
  statText: {
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.medium,
    color: theme.colors.text,
  },
  
  statLabel: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.textMuted,
  },
  
  bio: {
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.textSecondary,
    lineHeight: theme.typography.fontSize.md * theme.typography.lineHeight.normal,
  },
  
  specialties: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.xs,
    alignItems: 'center',
  },
  
  moreSpecialties: {
    fontSize: theme.typography.fontSize.xs,
    color: theme.colors.textMuted,
    marginLeft: theme.spacing.xs,
  },
});
