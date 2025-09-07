import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { MotiView } from 'moti';
import { 
  Bell, 
  CheckCircle, 
  Calendar, 
  Trophy, 
  Users, 
  Heart, 
  Zap,
  Target,
  Star,
  Clock,
  ChevronLeft
} from 'lucide-react-native';
import { Header } from '../../components/molecules/Header';
import { Card } from '../../components/atoms/Card';
import { Badge } from '../../components/atoms/Badge';
import { Button } from '../../components/atoms/Button';
import { theme } from '../../constants/theme';
import { router } from 'expo-router';

interface Notification {
  id: string;
  type: 'workout' | 'achievement' | 'social' | 'reminder' | 'system' | 'class';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  actionable?: boolean;
  actionText?: string;
  onAction?: () => void;
}

const notificationIcons = {
  workout: { icon: Zap, color: theme.colors.primary },
  achievement: { icon: Trophy, color: theme.colors.warning },
  social: { icon: Users, color: theme.colors.secondary },
  reminder: { icon: Bell, color: theme.colors.info },
  system: { icon: Star, color: theme.colors.textSecondary },
  class: { icon: Calendar, color: theme.colors.success },
};

export default function NotificationsScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'workout',
      title: 'Workout Reminder',
      message: 'Your scheduled "Push Day" workout starts in 30 minutes. Don\'t forget your water bottle!',
      timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
      read: false,
      actionable: true,
      actionText: 'Start Workout',
      onAction: () => {
        router.push('/(tabs)/workouts');
      },
    },
    {
      id: '2',
      type: 'achievement',
      title: 'New Achievement Unlocked! 🎉',
      message: 'Congratulations! You\'ve completed 7 consecutive workout days. You earned the "Consistent Warrior" badge.',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      read: false,
    },
    {
      id: '3',
      type: 'class',
      title: 'Class Booking Confirmed',
      message: 'Your spot in "HIIT Cardio Blast" with Sarah Johnson tomorrow at 6:00 PM has been confirmed.',
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
      read: true,
      actionable: true,
      actionText: 'View Class',
      onAction: () => {
        // Navigate to classes screen
      },
    },
    {
      id: '4',
      type: 'social',
      title: 'Friend Activity',
      message: 'Alex just completed their first marathon training session! Send them some encouragement.',
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
      read: true,
      actionable: true,
      actionText: 'Encourage',
    },
    {
      id: '5',
      type: 'reminder',
      title: 'Weekly Progress Check',
      message: 'Time to log your weekly measurements and see how you\'re progressing toward your goals.',
      timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
      read: true,
      actionable: true,
      actionText: 'Log Progress',
      onAction: () => {
        router.push('/(tabs)/progress');
      },
    },
    {
      id: '6',
      type: 'system',
      title: 'App Update Available',
      message: 'Version 1.2.0 is now available with new workout tracking features and bug fixes.',
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      read: true,
    },
    {
      id: '7',
      type: 'workout',
      title: 'Rest Day Reminder',
      message: 'You\'ve been crushing it! Remember that rest is just as important as training. Take today to recover.',
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
      read: true,
    },
    {
      id: '8',
      type: 'achievement',
      title: 'Monthly Goal Achieved! 🏆',
      message: 'Amazing! You\'ve completed 20 workouts this month, exceeding your goal by 25%.',
      timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
      read: true,
    },
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const formatTimestamp = (timestamp: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - timestamp.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    
    return timestamp.toLocaleDateString();
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id 
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, read: true }))
    );
  };

  const onRefresh = () => {
    setRefreshing(true);
    // Simulate refresh delay
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const groupedNotifications = notifications.reduce((groups, notification) => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const week = new Date(today);
    week.setDate(week.getDate() - 7);

    let group = 'Older';
    if (notification.timestamp.toDateString() === today.toDateString()) {
      group = 'Today';
    } else if (notification.timestamp.toDateString() === yesterday.toDateString()) {
      group = 'Yesterday';
    } else if (notification.timestamp > week) {
      group = 'This Week';
    }

    if (!groups[group]) {
      groups[group] = [];
    }
    groups[group].push(notification);
    return groups;
  }, {} as Record<string, Notification[]>);

  const renderNotification = (notification: Notification, index: number) => {
    const iconConfig = notificationIcons[notification.type];
    const IconComponent = iconConfig.icon;

    return (
      <MotiView
        key={notification.id}
        from={{ opacity: 0, translateY: 20 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ delay: index * 50 }}
      >
        <TouchableOpacity
          style={[
            styles.notificationItem,
            !notification.read && styles.unreadNotification
          ]}
          onPress={() => {
            if (!notification.read) {
              markAsRead(notification.id);
            }
          }}
        >
          <View style={styles.notificationLeft}>
            <View style={[
              styles.iconContainer,
              { backgroundColor: iconConfig.color + '20' }
            ]}>
              <IconComponent size={20} color={iconConfig.color} />
            </View>
            <View style={styles.notificationContent}>
              <View style={styles.notificationHeader}>
                <Text style={[
                  styles.notificationTitle,
                  !notification.read && styles.unreadTitle
                ]}>
                  {notification.title}
                </Text>
                {!notification.read && (
                  <View style={styles.unreadDot} />
                )}
              </View>
              <Text style={styles.notificationMessage}>
                {notification.message}
              </Text>
              <Text style={styles.notificationTime}>
                {formatTimestamp(notification.timestamp)}
              </Text>
              {notification.actionable && (
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={notification.onAction}
                >
                  <Text style={styles.actionButtonText}>
                    {notification.actionText}
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </TouchableOpacity>
      </MotiView>
    );
  };

  return (
    <LinearGradient
      colors={[theme.colors.background, theme.colors.surface]}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <Header
          title="Notifications"
          showBack
          rightContent={
            unreadCount > 0 ? (
              <TouchableOpacity onPress={markAllAsRead}>
                <Text style={styles.markAllRead}>Mark all read</Text>
              </TouchableOpacity>
            ) : undefined
          }
        />

        {/* Summary */}
        {unreadCount > 0 && (
          <MotiView
            from={{ opacity: 0, translateY: -20 }}
            animate={{ opacity: 1, translateY: 0 }}
            style={styles.summary}
          >
            <Card style={styles.summaryCard}>
              <View style={styles.summaryContent}>
                <Bell size={20} color={theme.colors.primary} />
                <Text style={styles.summaryText}>
                  You have {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}
                </Text>
              </View>
            </Card>
          </MotiView>
        )}

        <ScrollView 
          style={styles.content}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={theme.colors.primary}
            />
          }
        >
          {Object.entries(groupedNotifications).map(([group, groupNotifications]) => (
            <View key={group} style={styles.notificationGroup}>
              <Text style={styles.groupTitle}>{group}</Text>
              <Card style={styles.groupCard}>
                {groupNotifications.map((notification, index) => (
                  <View key={notification.id}>
                    {renderNotification(notification, index)}
                    {index < groupNotifications.length - 1 && (
                      <View style={styles.separator} />
                    )}
                  </View>
                ))}
              </Card>
            </View>
          ))}

          {notifications.length === 0 && (
            <MotiView
              from={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              style={styles.emptyState}
            >
              <Bell size={48} color={theme.colors.textSecondary} />
              <Text style={styles.emptyTitle}>No notifications</Text>
              <Text style={styles.emptyMessage}>
                You're all caught up! We'll notify you when something important happens.
              </Text>
            </MotiView>
          )}
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  markAllRead: {
    color: theme.colors.primary,
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.bold,
  },
  summary: {
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  summaryCard: {
    padding: theme.spacing.md,
  },
  summaryContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  summaryText: {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.regular,
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
  },
  notificationGroup: {
    marginBottom: theme.spacing.xl,
  },
  groupTitle: {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize.lg,
    fontFamily: theme.typography.fontFamily.bold,
    marginBottom: theme.spacing.md,
  },
  groupCard: {
    padding: 0,
    overflow: 'hidden',
  },
  notificationItem: {
    padding: theme.spacing.lg,
  },
  unreadNotification: {
    backgroundColor: theme.colors.primary + '05',
  },
  notificationLeft: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.md,
  },
  notificationContent: {
    flex: 1,
  },
  notificationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.xs,
  },
  notificationTitle: {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.bold,
    flex: 1,
  },
  unreadTitle: {
    color: theme.colors.text,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.primary,
    marginLeft: theme.spacing.sm,
  },
  notificationMessage: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.regular,
    lineHeight: theme.typography.fontSize.sm * 1.4,
    marginBottom: theme.spacing.sm,
  },
  notificationTime: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.xs,
    fontFamily: theme.typography.fontFamily.regular,
    marginBottom: theme.spacing.sm,
  },
  actionButton: {
    alignSelf: 'flex-start',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    backgroundColor: theme.colors.primary + '20',
    borderRadius: theme.borderRadius.md,
  },
  actionButtonText: {
    color: theme.colors.primary,
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.bold,
  },
  separator: {
    height: 1,
    backgroundColor: theme.colors.border,
    marginLeft: theme.spacing.lg + 40 + theme.spacing.md,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing['3xl'],
    gap: theme.spacing.lg,
  },
  emptyTitle: {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize.xl,
    fontFamily: theme.typography.fontFamily.bold,
  },
  emptyMessage: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.regular,
    textAlign: 'center',
    maxWidth: 280,
    lineHeight: theme.typography.fontSize.md * 1.5,
  },
});
