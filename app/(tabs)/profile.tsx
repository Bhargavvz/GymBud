import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { MotiView } from 'moti';
import { Card } from '../../components/atoms/Card';
import { Button } from '../../components/atoms/Button';
import { Input } from '../../components/atoms/Input';
import { useAuthStore } from '../../store/useAuthStore';
import { useHealthStore } from '../../store/useHealthStore';
import { CreditCard as Edit3, Settings, LogOut, Trophy } from 'lucide-react-native';

export default function ProfileScreen() {
  const { user, logout, updateProfile } = useAuthStore();
  const { userLevel, userXP, achievements } = useHealthStore();
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState(user);

  const handleSave = () => {
    if (editedUser) {
      updateProfile(editedUser);
      setIsEditing(false);
      Alert.alert('Success', 'Profile updated successfully');
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: logout },
      ]
    );
  };

  const unlockedAchievements = achievements.filter(a => a.unlockedAt);
  const bmi = user ? (user.weight / Math.pow(user.height / 100, 2)).toFixed(1) : '0';

  return (
    <LinearGradient
      colors={['#000000', '#1a1a1a']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header */}
          <MotiView
            from={{ opacity: 0, translateY: -20 }}
            animate={{ opacity: 1, translateY: 0 }}
            style={styles.header}
          >
            <Text style={styles.title}>Profile</Text>
            <TouchableOpacity onPress={() => setIsEditing(!isEditing)}>
              <Edit3 size={24} color="#00ff88" />
            </TouchableOpacity>
          </MotiView>

          {/* User Info Card */}
          <Card variant="gradient">
            <View style={styles.userInfo}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {user?.name?.split(' ').map(n => n[0]).join('').toUpperCase()}
                </Text>
              </View>
              <View style={styles.userDetails}>
                <Text style={styles.userName}>{user?.name}</Text>
                <Text style={styles.userEmail}>{user?.email}</Text>
                <View style={styles.levelInfo}>
                  <Trophy size={16} color="#00ff88" />
                  <Text style={styles.levelText}>Level {userLevel}</Text>
                  <Text style={styles.xpText}>• {userXP} XP</Text>
                </View>
              </View>
            </View>
          </Card>

          {/* Health Metrics */}
          {isEditing ? (
            <Card>
              <Text style={styles.sectionTitle}>Edit Profile</Text>
              <Input
                label="Name"
                value={editedUser?.name}
                onChangeText={(text) => setEditedUser(prev => prev ? { ...prev, name: text } : null)}
              />
              <Input
                label="Age"
                value={editedUser?.age?.toString()}
                onChangeText={(text) => setEditedUser(prev => prev ? { ...prev, age: parseInt(text) || 0 } : null)}
                keyboardType="numeric"
              />
              <Input
                label="Weight (kg)"
                value={editedUser?.weight?.toString()}
                onChangeText={(text) => setEditedUser(prev => prev ? { ...prev, weight: parseFloat(text) || 0 } : null)}
                keyboardType="numeric"
              />
              <Input
                label="Height (cm)"
                value={editedUser?.height?.toString()}
                onChangeText={(text) => setEditedUser(prev => prev ? { ...prev, height: parseInt(text) || 0 } : null)}
                keyboardType="numeric"
              />
              <View style={styles.editButtons}>
                <Button
                  title="Cancel"
                  variant="outline"
                  onPress={() => {
                    setEditedUser(user);
                    setIsEditing(false);
                  }}
                />
                <Button
                  title="Save"
                  variant="primary"
                  onPress={handleSave}
                />
              </View>
            </Card>
          ) : (
            <View style={styles.metricsGrid}>
              <MotiView
                from={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 300 }}
                style={styles.metricCard}
              >
                <Card>
                  <Text style={styles.metricValue}>{user?.weight} kg</Text>
                  <Text style={styles.metricLabel}>Weight</Text>
                </Card>
              </MotiView>
              <MotiView
                from={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 400 }}
                style={styles.metricCard}
              >
                <Card>
                  <Text style={styles.metricValue}>{user?.height} cm</Text>
                  <Text style={styles.metricLabel}>Height</Text>
                </Card>
              </MotiView>
              <MotiView
                from={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 500 }}
                style={styles.metricCard}
              >
                <Card>
                  <Text style={styles.metricValue}>{bmi}</Text>
                  <Text style={styles.metricLabel}>BMI</Text>
                </Card>
              </MotiView>
            </View>
          )}

          {/* Achievements */}
          <Card>
            <Text style={styles.sectionTitle}>Achievements ({unlockedAchievements.length})</Text>
            {unlockedAchievements.map((achievement, index) => (
              <MotiView
                key={achievement.id}
                from={{ opacity: 0, translateX: -20 }}
                animate={{ opacity: 1, translateX: 0 }}
                transition={{ delay: 600 + index * 100 }}
                style={styles.achievementItem}
              >
                <Text style={styles.achievementIcon}>{achievement.icon}</Text>
                <View style={styles.achievementContent}>
                  <Text style={styles.achievementTitle}>{achievement.title}</Text>
                  <Text style={styles.achievementDesc}>{achievement.description}</Text>
                </View>
                <Text style={styles.achievementXP}>+{achievement.xp} XP</Text>
              </MotiView>
            ))}
          </Card>

          {/* Settings */}
          <View style={styles.settingsSection}>
            <TouchableOpacity style={styles.settingsItem}>
              <Settings size={20} color="#999" />
              <Text style={styles.settingsText}>Settings</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.settingsItem} onPress={handleLogout}>
              <LogOut size={20} color="#ff4444" />
              <Text style={[styles.settingsText, { color: '#ff4444' }]}>Logout</Text>
            </TouchableOpacity>
          </View>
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
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
  },
  title: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: 'bold',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#00ff88',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  avatarText: {
    color: '#000000',
    fontSize: 24,
    fontWeight: 'bold',
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  userEmail: {
    color: '#999',
    fontSize: 14,
    marginVertical: 2,
  },
  levelInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  levelText: {
    color: '#00ff88',
    fontSize: 14,
    fontWeight: '600',
  },
  xpText: {
    color: '#999',
    fontSize: 14,
  },
  metricsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginVertical: 16,
  },
  metricCard: {
    flex: 1,
  },
  metricValue: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  metricLabel: {
    color: '#999',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 4,
  },
  sectionTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  achievementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  achievementIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  achievementContent: {
    flex: 1,
  },
  achievementTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  achievementDesc: {
    color: '#999',
    fontSize: 14,
  },
  achievementXP: {
    color: '#00ff88',
    fontSize: 14,
    fontWeight: 'bold',
  },
  editButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  settingsSection: {
    marginVertical: 24,
  },
  settingsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    marginVertical: 4,
  },
  settingsText: {
    color: '#ffffff',
    fontSize: 16,
    marginLeft: 12,
    fontWeight: '500',
  },
});