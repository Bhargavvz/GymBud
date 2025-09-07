import React from 'react';
import { View, Text, StyleSheet, Image, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { MotiView } from 'moti';
import { Button } from '../../components/atoms/Button';
import { router } from 'expo-router';
import { theme } from '../../constants/theme';
import { Zap, Target, TrendingUp } from 'lucide-react-native';

const { height } = Dimensions.get('window');

export default function WelcomeScreen() {
  return (
    <LinearGradient
      colors={[theme.colors.background, theme.colors.surface, theme.colors.background]}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        {/* Hero Image */}
        <MotiView
          from={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 200, duration: 800 }}
          style={styles.heroContainer}
        >
          <View style={styles.heroGlow}>
            <Image
              source={{ uri: 'https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg' }}
              style={styles.heroImage}
              resizeMode="cover"
            />
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.8)', '#000000']}
              style={styles.heroOverlay}
            />
          </View>
        </MotiView>

        {/* Content */}
        <View style={styles.content}>
          <MotiView
            from={{ opacity: 0, translateY: 30 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ delay: 600 }}
          >
            <Text style={styles.appName}>GymBud</Text>
            <Text style={styles.tagline}>Transform Your Fitness Journey</Text>
            <Text style={styles.description}>
              Join the elite fitness community. Track workouts, book classes, and achieve your goals with personalized guidance.
            </Text>
          </MotiView>

          <MotiView
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ delay: 800 }}
            style={styles.features}
          >
            <View style={styles.feature}>
              <View style={styles.featureIcon}>
                <Target size={16} color={theme.colors.primary} />
              </View>
              <Text style={styles.featureText}>Personalized Workout Plans</Text>
            </View>
            <View style={styles.feature}>
              <View style={styles.featureIcon}>
                <TrendingUp size={16} color={theme.colors.primary} />
              </View>
              <Text style={styles.featureText}>Progress Tracking & Analytics</Text>
            </View>
            <View style={styles.feature}>
              <View style={styles.featureIcon}>
                <Zap size={16} color={theme.colors.primary} />
              </View>
              <Text style={styles.featureText}>Nutrition & Meal Planning</Text>
            </View>
          </MotiView>

          <MotiView
            from={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1000 }}
            style={styles.buttons}
          >
            <Button
              title="Get Started"
              variant="primary"
              size="lg"
              onPress={() => router.push('/(auth)/signup')}
            />
            <Button
              title="Sign In"
              variant="outline"
              size="lg"
              onPress={() => router.push('/(auth)/login')}
            />
          </MotiView>
        </View>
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
  heroContainer: {
    height: height * 0.5,
    position: 'relative',
  },
  heroGlow: {
    position: 'relative',
    height: '100%',
    borderRadius: 20,
    overflow: 'hidden',
    marginHorizontal: 16,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '60%',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
    justifyContent: 'space-between',
  },
  appName: {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize['5xl'],
    fontFamily: theme.typography.fontFamily.bold,
    textAlign: 'center',
    letterSpacing: theme.typography.letterSpacing.tight,
  },
  tagline: {
    color: theme.colors.primary,
    fontSize: theme.typography.fontSize.xl,
    fontFamily: theme.typography.fontFamily.medium,
    textAlign: 'center',
    marginTop: theme.spacing.sm,
  },
  description: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.regular,
    textAlign: 'center',
    marginTop: theme.spacing.md,
    lineHeight: theme.typography.fontSize.md * theme.typography.lineHeight.relaxed,
    paddingHorizontal: theme.spacing.md,
  },
  features: {
    marginVertical: 32,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
  },
  featureIcon: {
    width: 32,
    height: 32,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.primary + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.md,
  },
  featureText: {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.medium,
    flex: 1,
  },
  buttons: {
    gap: 12,
    paddingBottom: 20,
  },
});