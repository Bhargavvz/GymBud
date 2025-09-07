import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Bell, Search, Menu } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { theme } from '../../constants/theme';
import { Badge } from '../atoms/Badge';

interface HeaderProps {
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  showSearch?: boolean;
  showNotifications?: boolean;
  showMenu?: boolean;
  onSearchPress?: () => void;
  onNotificationPress?: () => void;
  onMenuPress?: () => void;
  rightContent?: React.ReactNode;
  transparent?: boolean;
  notificationCount?: number;
}

export function Header({
  title,
  subtitle,
  showBack = false,
  showSearch = false,
  showNotifications = false,
  showMenu = false,
  onSearchPress,
  onNotificationPress,
  onMenuPress,
  rightContent,
  transparent = false,
  notificationCount = 0,
}: HeaderProps) {
  const router = useRouter();

  return (
    <SafeAreaView edges={['top']} style={[
      styles.container,
      transparent && styles.transparent
    ]}>
      <View style={styles.content}>
        <View style={styles.left}>
          {showBack && (
            <TouchableOpacity 
              onPress={() => router.back()} 
              style={styles.iconButton}
            >
              <ArrowLeft size={24} color={theme.colors.text} />
            </TouchableOpacity>
          )}
          {showMenu && (
            <TouchableOpacity 
              onPress={onMenuPress} 
              style={styles.iconButton}
            >
              <Menu size={24} color={theme.colors.text} />
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.center}>
          {title && <Text style={styles.title}>{title}</Text>}
          {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        </View>

        <View style={styles.right}>
          {showSearch && (
            <TouchableOpacity 
              onPress={onSearchPress} 
              style={styles.iconButton}
            >
              <Search size={22} color={theme.colors.text} />
            </TouchableOpacity>
          )}
          
          {showNotifications && (
            <TouchableOpacity 
              onPress={onNotificationPress} 
              style={styles.iconButton}
            >
              <View>
                <Bell size={22} color={theme.colors.text} />
                {notificationCount > 0 && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>
                      {notificationCount > 9 ? '9+' : notificationCount}
                    </Text>
                  </View>
                )}
              </View>
            </TouchableOpacity>
          )}
          
          {rightContent}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.background,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  
  transparent: {
    backgroundColor: 'transparent',
    borderBottomWidth: 0,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    minHeight: 56,
  },
  
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 48,
  },
  
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    minWidth: 48,
  },
  
  title: {
    fontSize: theme.typography.fontSize.lg,
    fontFamily: theme.typography.fontFamily.bold,
    color: theme.colors.text,
    textAlign: 'center',
  },
  
  subtitle: {
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.regular,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginTop: 2,
  },
  
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: theme.borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 4,
  },
  
  badge: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: theme.colors.error,
    borderRadius: theme.borderRadius.full,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  
  badgeText: {
    color: theme.colors.text,
    fontSize: 10,
    fontFamily: theme.typography.fontFamily.bold,
  },
});
