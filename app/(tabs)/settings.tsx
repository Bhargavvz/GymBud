import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { MotiView } from 'moti';
import { 
  ChevronLeft, 
  User, 
  Bell, 
  Shield, 
  Globe, 
  Heart, 
  Moon, 
  Smartphone, 
  HelpCircle, 
  Mail, 
  Star, 
  LogOut,
  ChevronRight,
  Check,
  X
} from 'lucide-react-native';
import { Header } from '../../components/molecules/Header';
import { Card } from '../../components/atoms/Card';
import { Button } from '../../components/atoms/Button';
import { Modal } from '../../components/atoms/Modal';
import { theme } from '../../constants/theme';
import { router } from 'expo-router';

interface SettingSection {
  title: string;
  items: SettingItem[];
}

interface SettingItem {
  id: string;
  title: string;
  subtitle?: string;
  icon: React.ReactNode;
  type: 'navigation' | 'toggle' | 'action';
  value?: boolean;
  onPress?: () => void;
  onToggle?: (value: boolean) => void;
  destructive?: boolean;
}

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState({
    workoutReminders: true,
    classUpdates: true,
    achievements: true,
    socialActivity: false,
    marketing: false,
  });
  
  const [privacy, setPrivacy] = useState({
    publicProfile: true,
    shareWorkouts: false,
    dataCollection: true,
  });

  const [preferences, setPreferences] = useState({
    darkMode: false,
    units: 'imperial', // imperial or metric
    language: 'English',
  });

  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleLogout = () => {
    setShowLogoutModal(false);
    // Add logout logic here
    router.replace('/(auth)/welcome');
  };

  const handleDeleteAccount = () => {
    setShowDeleteModal(false);
    // Add account deletion logic here
    Alert.alert(
      'Account Deleted',
      'Your account has been permanently deleted.',
      [{ text: 'OK', onPress: () => router.replace('/(auth)/welcome') }]
    );
  };

  const sections: SettingSection[] = [
    {
      title: 'Account',
      items: [
        {
          id: 'profile',
          title: 'Edit Profile',
          subtitle: 'Update your personal information',
          icon: <User size={20} color={theme.colors.primary} />,
          type: 'navigation',
          onPress: () => {
            // Navigate to edit profile screen
            Alert.alert('Edit Profile', 'Profile editing screen would open here');
          },
        },
        {
          id: 'subscription',
          title: 'Subscription',
          subtitle: 'Manage your membership',
          icon: <Star size={20} color={theme.colors.primary} />,
          type: 'navigation',
          onPress: () => {
            Alert.alert('Subscription', 'Subscription management would open here');
          },
        },
      ],
    },
    {
      title: 'Notifications',
      items: [
        {
          id: 'workout_reminders',
          title: 'Workout Reminders',
          subtitle: 'Get notified about scheduled workouts',
          icon: <Bell size={20} color={theme.colors.primary} />,
          type: 'toggle',
          value: notifications.workoutReminders,
          onToggle: (value) => setNotifications(prev => ({ ...prev, workoutReminders: value })),
        },
        {
          id: 'class_updates',
          title: 'Class Updates',
          subtitle: 'Notifications about class changes',
          icon: <Bell size={20} color={theme.colors.primary} />,
          type: 'toggle',
          value: notifications.classUpdates,
          onToggle: (value) => setNotifications(prev => ({ ...prev, classUpdates: value })),
        },
        {
          id: 'achievements',
          title: 'Achievements',
          subtitle: 'Celebrate your milestones',
          icon: <Star size={20} color={theme.colors.primary} />,
          type: 'toggle',
          value: notifications.achievements,
          onToggle: (value) => setNotifications(prev => ({ ...prev, achievements: value })),
        },
        {
          id: 'social_activity',
          title: 'Social Activity',
          subtitle: 'Friend activities and challenges',
          icon: <Heart size={20} color={theme.colors.primary} />,
          type: 'toggle',
          value: notifications.socialActivity,
          onToggle: (value) => setNotifications(prev => ({ ...prev, socialActivity: value })),
        },
        {
          id: 'marketing',
          title: 'Marketing',
          subtitle: 'Promotional offers and news',
          icon: <Mail size={20} color={theme.colors.primary} />,
          type: 'toggle',
          value: notifications.marketing,
          onToggle: (value) => setNotifications(prev => ({ ...prev, marketing: value })),
        },
      ],
    },
    {
      title: 'Privacy & Security',
      items: [
        {
          id: 'public_profile',
          title: 'Public Profile',
          subtitle: 'Allow others to see your profile',
          icon: <Shield size={20} color={theme.colors.primary} />,
          type: 'toggle',
          value: privacy.publicProfile,
          onToggle: (value) => setPrivacy(prev => ({ ...prev, publicProfile: value })),
        },
        {
          id: 'share_workouts',
          title: 'Share Workouts',
          subtitle: 'Share your workout achievements',
          icon: <Heart size={20} color={theme.colors.primary} />,
          type: 'toggle',
          value: privacy.shareWorkouts,
          onToggle: (value) => setPrivacy(prev => ({ ...prev, shareWorkouts: value })),
        },
        {
          id: 'data_collection',
          title: 'Data Collection',
          subtitle: 'Help improve our services',
          icon: <Smartphone size={20} color={theme.colors.primary} />,
          type: 'toggle',
          value: privacy.dataCollection,
          onToggle: (value) => setPrivacy(prev => ({ ...prev, dataCollection: value })),
        },
        {
          id: 'privacy_policy',
          title: 'Privacy Policy',
          subtitle: 'Learn how we protect your data',
          icon: <Shield size={20} color={theme.colors.primary} />,
          type: 'navigation',
          onPress: () => {
            Alert.alert('Privacy Policy', 'Privacy policy document would open here');
          },
        },
      ],
    },
    {
      title: 'Preferences',
      items: [
        {
          id: 'dark_mode',
          title: 'Dark Mode',
          subtitle: 'Switch to dark theme',
          icon: <Moon size={20} color={theme.colors.primary} />,
          type: 'toggle',
          value: preferences.darkMode,
          onToggle: (value) => setPreferences(prev => ({ ...prev, darkMode: value })),
        },
        {
          id: 'units',
          title: 'Units',
          subtitle: preferences.units === 'imperial' ? 'Imperial (lbs, ft)' : 'Metric (kg, cm)',
          icon: <Globe size={20} color={theme.colors.primary} />,
          type: 'navigation',
          onPress: () => {
            const newUnit = preferences.units === 'imperial' ? 'metric' : 'imperial';
            setPreferences(prev => ({ ...prev, units: newUnit }));
          },
        },
        {
          id: 'language',
          title: 'Language',
          subtitle: preferences.language,
          icon: <Globe size={20} color={theme.colors.primary} />,
          type: 'navigation',
          onPress: () => {
            Alert.alert('Language', 'Language selection would open here');
          },
        },
      ],
    },
    {
      title: 'Support',
      items: [
        {
          id: 'help',
          title: 'Help Center',
          subtitle: 'Get answers to common questions',
          icon: <HelpCircle size={20} color={theme.colors.primary} />,
          type: 'navigation',
          onPress: () => {
            Alert.alert('Help Center', 'Help documentation would open here');
          },
        },
        {
          id: 'contact',
          title: 'Contact Support',
          subtitle: 'Get in touch with our team',
          icon: <Mail size={20} color={theme.colors.primary} />,
          type: 'navigation',
          onPress: () => {
            Alert.alert('Contact Support', 'Support contact form would open here');
          },
        },
        {
          id: 'feedback',
          title: 'Send Feedback',
          subtitle: 'Help us improve the app',
          icon: <Star size={20} color={theme.colors.primary} />,
          type: 'navigation',
          onPress: () => {
            Alert.alert('Send Feedback', 'Feedback form would open here');
          },
        },
      ],
    },
    {
      title: 'Account Actions',
      items: [
        {
          id: 'logout',
          title: 'Sign Out',
          subtitle: 'Sign out of your account',
          icon: <LogOut size={20} color={theme.colors.error} />,
          type: 'action',
          onPress: () => setShowLogoutModal(true),
          destructive: true,
        },
        {
          id: 'delete',
          title: 'Delete Account',
          subtitle: 'Permanently delete your account',
          icon: <X size={20} color={theme.colors.error} />,
          type: 'action',
          onPress: () => setShowDeleteModal(true),
          destructive: true,
        },
      ],
    },
  ];

  const renderSettingItem = (item: SettingItem, index: number) => {
    return (
      <MotiView
        key={item.id}
        from={{ opacity: 0, translateY: 20 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ delay: index * 50 }}
      >
        <TouchableOpacity
          style={[styles.settingItem, item.destructive && styles.destructiveItem]}
          onPress={item.onPress}
          disabled={item.type === 'toggle'}
        >
          <View style={styles.settingLeft}>
            <View style={[
              styles.settingIcon,
              item.destructive && styles.destructiveIcon
            ]}>
              {item.icon}
            </View>
            <View style={styles.settingContent}>
              <Text style={[
                styles.settingTitle,
                item.destructive && styles.destructiveText
              ]}>
                {item.title}
              </Text>
              {item.subtitle && (
                <Text style={styles.settingSubtitle}>{item.subtitle}</Text>
              )}
            </View>
          </View>
          
          <View style={styles.settingRight}>
            {item.type === 'toggle' && (
              <Switch
                value={item.value}
                onValueChange={item.onToggle}
                trackColor={{
                  false: theme.colors.border,
                  true: theme.colors.primary + '80',
                }}
                thumbColor={item.value ? theme.colors.primary : theme.colors.surface}
              />
            )}
            {item.type === 'navigation' && (
              <ChevronRight size={16} color={theme.colors.textSecondary} />
            )}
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
          title="Settings"
          showBack
        />
        
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {sections.map((section, sectionIndex) => (
            <MotiView
              key={section.title}
              from={{ opacity: 0, translateY: 30 }}
              animate={{ opacity: 1, translateY: 0 }}
              transition={{ delay: sectionIndex * 100 }}
              style={styles.section}
            >
              <Text style={styles.sectionTitle}>{section.title}</Text>
              <Card style={styles.sectionCard}>
                {section.items.map((item, itemIndex) => (
                  <View key={item.id}>
                    {renderSettingItem(item, itemIndex)}
                    {itemIndex < section.items.length - 1 && <View style={styles.separator} />}
                  </View>
                ))}
              </Card>
            </MotiView>
          ))}
          
          <View style={styles.footer}>
            <Text style={styles.version}>GymBud v1.0.0</Text>
            <Text style={styles.copyright}>© 2024 GymBud. All rights reserved.</Text>
          </View>
        </ScrollView>

        {/* Logout Confirmation Modal */}
        <Modal
          visible={showLogoutModal}
          onClose={() => setShowLogoutModal(false)}
          title="Sign Out"
          type="warning"
        >
          <Text style={styles.modalText}>
            Are you sure you want to sign out? You'll need to sign in again to access your account.
          </Text>
          <View style={styles.modalActions}>
            <View style={styles.modalButton}>
              <Button
                title="Cancel"
                variant="outline"
                onPress={() => setShowLogoutModal(false)}
              />
            </View>
            <View style={styles.modalButton}>
              <Button
                title="Sign Out"
                variant="primary"
                onPress={handleLogout}
              />
            </View>
          </View>
        </Modal>

        {/* Delete Account Confirmation Modal */}
        <Modal
          visible={showDeleteModal}
          onClose={() => setShowDeleteModal(false)}
          title="Delete Account"
          type="error"
        >
          <Text style={styles.modalText}>
            This action cannot be undone. All your data, workouts, and progress will be permanently deleted.
          </Text>
          <Text style={[styles.modalText, styles.warningText]}>
            Are you absolutely sure you want to delete your account?
          </Text>
          <View style={styles.modalActions}>
            <View style={styles.modalButton}>
              <Button
                title="Cancel"
                variant="outline"
                onPress={() => setShowDeleteModal(false)}
              />
            </View>
            <View style={styles.modalButton}>
              <Button
                title="Delete Account"
                variant="primary"
                onPress={handleDeleteAccount}
              />
            </View>
          </View>
        </Modal>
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
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
  },
  section: {
    marginBottom: theme.spacing.xl,
  },
  sectionTitle: {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize.lg,
    fontFamily: theme.typography.fontFamily.bold,
    marginBottom: theme.spacing.md,
  },
  sectionCard: {
    padding: 0,
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing.lg,
  },
  destructiveItem: {
    backgroundColor: theme.colors.error + '10',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.primary + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.md,
  },
  destructiveIcon: {
    backgroundColor: theme.colors.error + '20',
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.bold,
    marginBottom: theme.spacing.xs / 2,
  },
  destructiveText: {
    color: theme.colors.error,
  },
  settingSubtitle: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.regular,
  },
  settingRight: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  separator: {
    height: 1,
    backgroundColor: theme.colors.border,
    marginLeft: theme.spacing.lg + 40 + theme.spacing.md,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: theme.spacing.xl,
    gap: theme.spacing.xs,
  },
  version: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.regular,
  },
  copyright: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.xs,
    fontFamily: theme.typography.fontFamily.regular,
  },
  modalText: {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.regular,
    lineHeight: theme.typography.fontSize.md * 1.5,
    marginBottom: theme.spacing.lg,
  },
  warningText: {
    color: theme.colors.error,
    fontFamily: theme.typography.fontFamily.bold,
  },
  modalActions: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  modalButton: {
    flex: 1,
  },
});
