import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { MotiView } from 'moti';
import { Calendar, Clock, Users, MapPin, Star, Dumbbell } from 'lucide-react-native';
import { theme } from '../../constants/theme';
import { Card } from '../atoms/Card';
import { Badge } from '../atoms/Badge';
import { Avatar } from '../atoms/Avatar';
import { Button } from '../atoms/Button';
import { GymClass } from '../../types';
import { LinearGradient } from 'expo-linear-gradient';
import { format } from 'date-fns';

interface ClassCardProps {
  gymClass: GymClass;
  onPress?: () => void;
  onBook?: () => void;
  variant?: 'horizontal' | 'vertical';
}

export function ClassCard({ 
  gymClass, 
  onPress,
  onBook,
  variant = 'vertical'
}: ClassCardProps) {
  const isFullyBooked = gymClass.enrolled >= gymClass.capacity;
  const spotsLeft = gymClass.capacity - gymClass.enrolled;

  if (variant === 'horizontal') {
    return (
      <Card variant="outlined" onPress={onPress}>
        <View style={styles.horizontalContainer}>
          <Image 
            source={{ uri: gymClass.imageUrl }} 
            style={styles.horizontalImage}
            resizeMode="cover"
          />
          
          <View style={styles.horizontalContent}>
            <View>
              <View style={styles.horizontalHeader}>
                <Badge 
                  label={gymClass.category} 
                  variant="secondary" 
                  size="sm"
                />
                {gymClass.status === 'upcoming' && spotsLeft <= 5 && !isFullyBooked && (
                  <Badge 
                    label={`${spotsLeft} spots`} 
                    variant="warning" 
                    size="sm"
                  />
                )}
              </View>
              
              <Text style={styles.horizontalTitle} numberOfLines={1}>
                {gymClass.name}
              </Text>
              
              <View style={styles.horizontalInfo}>
                <View style={styles.infoItem}>
                  <Clock size={14} color={theme.colors.textMuted} />
                  <Text style={styles.infoText}>
                    {format(new Date(gymClass.startTime), 'h:mm a')}
                  </Text>
                </View>
                <View style={styles.infoItem}>
                  <Users size={14} color={theme.colors.textMuted} />
                  <Text style={styles.infoText}>
                    {gymClass.enrolled}/{gymClass.capacity}
                  </Text>
                </View>
              </View>
            </View>
            
            <View style={styles.horizontalTrainer}>
              <Avatar 
                source={gymClass.trainer?.photo} 
                name={gymClass.trainer?.name || 'Trainer'}
                size="xs"
              />
              <Text style={styles.trainerName} numberOfLines={1}>
                {gymClass.trainer?.name}
              </Text>
            </View>
          </View>
        </View>
      </Card>
    );
  }

  return (
    <Card variant="elevated" onPress={onPress}>
      <View style={styles.imageContainer}>
        <Image 
          source={{ uri: gymClass.imageUrl }} 
          style={styles.image}
          resizeMode="cover"
        />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.8)']}
          style={styles.imageGradient}
        />
        
        <View style={styles.imageOverlay}>
          <Badge 
            label={gymClass.difficulty} 
            variant="primary" 
            size="sm"
          />
          <View style={styles.duration}>
            <Clock size={16} color={theme.colors.text} />
            <Text style={styles.durationText}>{gymClass.duration} min</Text>
          </View>
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {gymClass.name}
        </Text>
        
        <View style={styles.meta}>
          <View style={styles.metaRow}>
            <Calendar size={16} color={theme.colors.textMuted} />
            <Text style={styles.metaText}>
              {format(new Date(gymClass.startTime), 'EEE, MMM d')}
            </Text>
          </View>
          
          <View style={styles.metaRow}>
            <Clock size={16} color={theme.colors.textMuted} />
            <Text style={styles.metaText}>
              {format(new Date(gymClass.startTime), 'h:mm a')}
            </Text>
          </View>
          
          <View style={styles.metaRow}>
            <MapPin size={16} color={theme.colors.textMuted} />
            <Text style={styles.metaText} numberOfLines={1}>
              {gymClass.location}
            </Text>
          </View>
        </View>

        <View style={styles.footer}>
          <View style={styles.trainerInfo}>
            <Avatar 
              source={gymClass.trainer?.photo} 
              name={gymClass.trainer?.name || 'Trainer'}
              size="sm"
            />
            <View style={styles.trainerDetails}>
              <Text style={styles.trainerName}>
                {gymClass.trainer?.name}
              </Text>
              {gymClass.trainer?.rating && (
                <View style={styles.rating}>
                  <Star size={12} color={theme.colors.warning} fill={theme.colors.warning} />
                  <Text style={styles.ratingText}>
                    {gymClass.trainer.rating.toFixed(1)}
                  </Text>
                </View>
              )}
            </View>
          </View>

          {gymClass.status === 'upcoming' && onBook && (
            <Button
              title={isFullyBooked ? 'Join Waitlist' : 'Book'}
              onPress={onBook}
              variant={isFullyBooked ? 'outline' : 'primary'}
              size="sm"
            />
          )}
        </View>

        {isFullyBooked ? (
          <Badge 
            label="Fully Booked" 
            variant="error" 
            size="sm"
          />
        ) : spotsLeft <= 5 && (
          <Badge 
            label={`Only ${spotsLeft} spots left!`} 
            variant="warning" 
            size="sm"
          />
        )}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  // Vertical variant
  imageContainer: {
    height: 180,
    marginTop: -theme.spacing.md,
    marginHorizontal: -theme.spacing.md,
    position: 'relative',
    overflow: 'hidden',
  },
  
  image: {
    width: '100%',
    height: '100%',
  },
  
  imageGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
  },
  
  imageOverlay: {
    position: 'absolute',
    top: theme.spacing.md,
    left: theme.spacing.md,
    right: theme.spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  
  duration: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
    backgroundColor: theme.colors.background + '80',
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.full,
  },
  
  durationText: {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.medium,
  },
  
  content: {
    paddingTop: theme.spacing.md,
    gap: theme.spacing.md,
  },
  
  title: {
    fontSize: theme.typography.fontSize.lg,
    fontFamily: theme.typography.fontFamily.bold,
    color: theme.colors.text,
    lineHeight: theme.typography.fontSize.lg * 1.3,
  },
  
  meta: {
    gap: theme.spacing.sm,
  },
  
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  
  metaText: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.textSecondary,
    flex: 1,
  },
  
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  
  trainerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    flex: 1,
  },
  
  trainerDetails: {
    flex: 1,
  },
  
  trainerName: {
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.medium,
    color: theme.colors.text,
  },
  
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    marginTop: 2,
  },
  
  ratingText: {
    fontSize: theme.typography.fontSize.xs,
    color: theme.colors.textSecondary,
  },
  
  // Horizontal variant
  horizontalContainer: {
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
  
  horizontalImage: {
    width: 100,
    height: 80,
    borderRadius: theme.borderRadius.lg,
  },
  
  horizontalContent: {
    flex: 1,
    justifyContent: 'space-between',
  },
  
  horizontalHeader: {
    flexDirection: 'row',
    gap: theme.spacing.xs,
    marginBottom: theme.spacing.xs,
  },
  
  horizontalTitle: {
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.medium,
    color: theme.colors.text,
  },
  
  horizontalInfo: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    marginTop: theme.spacing.xs,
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
  
  horizontalTrainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
    marginTop: theme.spacing.sm,
  },
});
