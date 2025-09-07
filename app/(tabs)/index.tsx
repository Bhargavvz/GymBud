import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MotiView } from 'moti';
import { LinearGradient } from 'expo-linear-gradient';
import { Card } from '../../components/atoms/Card';
import { Button } from '../../components/atoms/Button';
import { useAuthStore } from '../../store/useAuthStore';
import { useHealthStore } from '../../store/useHealthStore';
import { Calendar, Flame, Target, Trophy } from 'lucide-react-native';

export default function HomeScreen() {
  const { user } = useAuthStore();
  const { userLevel, userXP, streak } = useHealthStore();

  const quickStats = [
    { label: 'Streak', value: `${streak}`, icon: <Flame size={20} color="#ff6b35" /> },
    { label: 'Level', value: `${userLevel}`, icon: <Trophy size={20} color="#00ff88" /> },
    { label: 'This Week', value: '4/5', icon: <Target size={20} color="#0099ff" /> },
  ];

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
            transition={{ delay: 100 }}
            style={styles.header}
          >
            <Text style={styles.greeting}>Good morning,</Text>
            <Text style={styles.name}>{user?.name || 'Athlete'}</Text>
            <Text style={styles.subtitle}>Ready to crush your goals today?</Text>
          </MotiView>

          {/* Quick Stats */}
          <MotiView
            from={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 200 }}
            style={styles.statsContainer}
          >
            {quickStats.map((stat, index) => (
              <Card key={stat.label} style={styles.statCard}>
                <View style={styles.statContent}>
                  {stat.icon}
                  <Text style={styles.statValue}>{stat.value}</Text>
                  <Text style={styles.statLabel}>{stat.label}</Text>
                </View>
              </Card>
            ))}
          </MotiView>

          {/* XP Progress */}
          <Card style={styles.xpCard}>
            <View style={styles.xpHeader}>
              <Text style={styles.xpTitle}>Level {userLevel}</Text>
              <Text style={styles.xpText}>{userXP % 1000}/1000 XP</Text>
            </View>
            <View style={styles.xpBar}>
              <MotiView
                from={{ width: 0 }}
                animate={{ width: `${(userXP % 1000) / 10}%` }}
                transition={{ delay: 500, duration: 1000 }}
                style={styles.xpProgress}
              />
            </View>
          </Card>

          {/* Today's Workout */}
          <Card variant="gradient">
            <View style={styles.todayWorkout}>
              <Calendar size={24} color="#00ff88" />
              <View style={styles.todayContent}>
                <Text style={styles.todayTitle}>Today&apos;s Workout</Text>
                <Text style={styles.todaySubtitle}>Push Day - Upper Body Focus</Text>
              </View>
              <Button
                title="Start"
                variant="primary"
                size="sm"
                onPress={() => {}}
              />
            </View>
          </Card>

          {/* Quick Actions */}
          <View style={styles.quickActions}>
            <Button
              title="Log Weight"
              variant="outline"
              size="md"
              onPress={() => {}}
            />
            <Button
              title="Daily Check-in"
              variant="secondary"
              size="md"
              onPress={() => {}}
            />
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
    paddingVertical: 24,
  },
  greeting: {
    color: '#ccc',
    fontSize: 16,
  },
  name: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: 'bold',
    marginVertical: 4,
  },
  subtitle: {
    color: '#999',
    fontSize: 14,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 16,
  },
  statCard: {
    flex: 1,
    marginHorizontal: 4,
  },
  statContent: {
    alignItems: 'center',
  },
  statValue: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 8,
  },
  statLabel: {
    color: '#999',
    fontSize: 12,
  },
  xpCard: {
    marginVertical: 16,
  },
  xpHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  xpTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  xpText: {
    color: '#999',
    fontSize: 14,
  },
  xpBar: {
    height: 8,
    backgroundColor: '#333',
    borderRadius: 4,
    overflow: 'hidden',
  },
  xpProgress: {
    height: '100%',
    backgroundColor: '#00ff88',
  },
  todayWorkout: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  todayContent: {
    flex: 1,
  },
  todayTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  todaySubtitle: {
    color: '#ccc',
    fontSize: 14,
  },
  quickActions: {
    flexDirection: 'row',
    gap: 12,
    marginVertical: 24,
  },
});