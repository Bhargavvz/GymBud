import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { MotiView, AnimatePresence } from 'moti';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react-native';
import { Button } from '../../components/atoms/Button';
import { Card } from '../../components/atoms/Card';
import { Input } from '../../components/atoms/Input';
import { theme } from '../../constants/theme';
import { router } from 'expo-router';
import { FitnessGoal, ExperienceLevel } from '../../types';

const { width } = Dimensions.get('window');

interface OnboardingStep {
  id: string;
  title: string;
  subtitle: string;
  component: React.ReactNode;
}

interface OnboardingData {
  name: string;
  age: string;
  weight: string;
  height: string;
  fitnessGoal: FitnessGoal | '';
  experienceLevel: ExperienceLevel | '';
  workoutDays: number;
  preferredTime: string;
}

export default function OnboardingScreen() {
  const [currentStep, setCurrentStep] = useState(0);
  const [data, setData] = useState<OnboardingData>({
    name: '',
    age: '',
    weight: '',
    height: '',
    fitnessGoal: '',
    experienceLevel: '',
    workoutDays: 3,
    preferredTime: 'morning',
  });

  const fitnessGoals: { key: FitnessGoal; label: string; description: string; icon: string }[] = [
    { key: 'weight_loss', label: 'Lose Weight', description: 'Burn fat and get lean', icon: '🔥' },
    { key: 'muscle_gain', label: 'Build Muscle', description: 'Gain strength and size', icon: '💪' },
    { key: 'strength', label: 'Get Stronger', description: 'Increase your power', icon: '⚡' },
    { key: 'endurance', label: 'Improve Endurance', description: 'Boost your stamina', icon: '🏃' },
    { key: 'general_fitness', label: 'Stay Healthy', description: 'Overall wellness', icon: '❤️' },
  ];

  const experienceLevels: { key: ExperienceLevel; label: string; description: string }[] = [
    { key: 'beginner', label: 'Beginner', description: 'New to fitness or returning after a break' },
    { key: 'intermediate', label: 'Intermediate', description: 'Some experience with regular workouts' },
    { key: 'advanced', label: 'Advanced', description: 'Experienced with consistent training' },
    { key: 'expert', label: 'Expert', description: 'Professional or competitive level' },
  ];

  const workoutTimes = [
    { key: 'morning', label: 'Early Morning', time: '6:00 - 9:00 AM' },
    { key: 'midday', label: 'Midday', time: '11:00 AM - 2:00 PM' },
    { key: 'afternoon', label: 'Afternoon', time: '3:00 - 6:00 PM' },
    { key: 'evening', label: 'Evening', time: '7:00 - 10:00 PM' },
  ];

  const steps: OnboardingStep[] = [
    {
      id: 'welcome',
      title: 'Welcome to GymBud!',
      subtitle: 'Let\'s personalize your fitness journey',
      component: (
        <MotiView
          from={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          style={styles.welcomeContainer}
        >
          <Text style={styles.welcomeIcon}>🎯</Text>
          <Text style={styles.welcomeText}>
            We'll create a personalized workout plan just for you. This will only take a few minutes.
          </Text>
          <View style={styles.featureList}>
            {[
              'Personalized workout plans',
              'Progress tracking & analytics',
              'Expert trainer guidance',
              'Nutrition recommendations'
            ].map((feature, index) => (
              <MotiView
                key={index}
                from={{ opacity: 0, translateX: -20 }}
                animate={{ opacity: 1, translateX: 0 }}
                transition={{ delay: 200 + index * 100 }}
                style={styles.featureItem}
              >
                <Check size={16} color={theme.colors.primary} />
                <Text style={styles.featureText}>{feature}</Text>
              </MotiView>
            ))}
          </View>
        </MotiView>
      ),
    },
    {
      id: 'personal_info',
      title: 'Tell us about yourself',
      subtitle: 'Basic information to get started',
      component: (
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          style={styles.formContainer}
        >
          <Input
            label="Full Name"
            placeholder="Enter your full name"
            value={data.name}
            onChangeText={(text) => setData(prev => ({ ...prev, name: text }))}
          />
          <View style={styles.inputRow}>
            <View style={styles.inputHalf}>
              <Input
                label="Age"
                placeholder="25"
                value={data.age}
                onChangeText={(text) => setData(prev => ({ ...prev, age: text }))}
                keyboardType="numeric"
              />
            </View>
            <View style={styles.inputHalf}>
              <Input
                label="Weight (lbs)"
                placeholder="150"
                value={data.weight}
                onChangeText={(text) => setData(prev => ({ ...prev, weight: text }))}
                keyboardType="numeric"
              />
            </View>
          </View>
          <Input
            label="Height (inches)"
            placeholder="68"
            value={data.height}
            onChangeText={(text) => setData(prev => ({ ...prev, height: text }))}
            keyboardType="numeric"
          />
        </MotiView>
      ),
    },
    {
      id: 'fitness_goal',
      title: 'What\'s your main goal?',
      subtitle: 'This helps us create the perfect plan for you',
      component: (
        <View style={styles.optionsContainer}>
          {fitnessGoals.map((goal, index) => (
            <MotiView
              key={goal.key}
              from={{ opacity: 0, translateY: 20 }}
              animate={{ opacity: 1, translateY: 0 }}
              transition={{ delay: index * 100 }}
            >
              <TouchableOpacity
                style={[
                  styles.optionCard,
                  data.fitnessGoal === goal.key && styles.selectedOption
                ]}
                onPress={() => setData(prev => ({ ...prev, fitnessGoal: goal.key }))}
              >
                <Text style={styles.optionIcon}>{goal.icon}</Text>
                <Text style={[
                  styles.optionLabel,
                  data.fitnessGoal === goal.key && styles.selectedOptionText
                ]}>
                  {goal.label}
                </Text>
                <Text style={[
                  styles.optionDescription,
                  data.fitnessGoal === goal.key && styles.selectedOptionDescription
                ]}>
                  {goal.description}
                </Text>
              </TouchableOpacity>
            </MotiView>
          ))}
        </View>
      ),
    },
    {
      id: 'experience',
      title: 'What\'s your experience level?',
      subtitle: 'We\'ll adjust the intensity accordingly',
      component: (
        <View style={styles.optionsContainer}>
          {experienceLevels.map((level, index) => (
            <MotiView
              key={level.key}
              from={{ opacity: 0, translateY: 20 }}
              animate={{ opacity: 1, translateY: 0 }}
              transition={{ delay: index * 100 }}
            >
              <TouchableOpacity
                style={[
                  styles.levelCard,
                  data.experienceLevel === level.key && styles.selectedOption
                ]}
                onPress={() => setData(prev => ({ ...prev, experienceLevel: level.key }))}
              >
                <Text style={[
                  styles.levelLabel,
                  data.experienceLevel === level.key && styles.selectedOptionText
                ]}>
                  {level.label}
                </Text>
                <Text style={[
                  styles.levelDescription,
                  data.experienceLevel === level.key && styles.selectedOptionDescription
                ]}>
                  {level.description}
                </Text>
              </TouchableOpacity>
            </MotiView>
          ))}
        </View>
      ),
    },
    {
      id: 'schedule',
      title: 'When do you prefer to work out?',
      subtitle: 'Choose your ideal workout time',
      component: (
        <View style={styles.scheduleContainer}>
          <View style={styles.workoutDaysContainer}>
            <Text style={styles.scheduleLabel}>Workout days per week</Text>
            <View style={styles.daysSelector}>
              {[1, 2, 3, 4, 5, 6, 7].map((days) => (
                <TouchableOpacity
                  key={days}
                  style={[
                    styles.dayButton,
                    data.workoutDays === days && styles.selectedDay
                  ]}
                  onPress={() => setData(prev => ({ ...prev, workoutDays: days }))}
                >
                  <Text style={[
                    styles.dayButtonText,
                    data.workoutDays === days && styles.selectedDayText
                  ]}>
                    {days}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          
          <View style={styles.timeContainer}>
            <Text style={styles.scheduleLabel}>Preferred time</Text>
            {workoutTimes.map((time, index) => (
              <MotiView
                key={time.key}
                from={{ opacity: 0, translateX: -20 }}
                animate={{ opacity: 1, translateX: 0 }}
                transition={{ delay: index * 100 }}
              >
                <TouchableOpacity
                  style={[
                    styles.timeCard,
                    data.preferredTime === time.key && styles.selectedOption
                  ]}
                  onPress={() => setData(prev => ({ ...prev, preferredTime: time.key }))}
                >
                  <Text style={[
                    styles.timeLabel,
                    data.preferredTime === time.key && styles.selectedOptionText
                  ]}>
                    {time.label}
                  </Text>
                  <Text style={[
                    styles.timeDescription,
                    data.preferredTime === time.key && styles.selectedOptionDescription
                  ]}>
                    {time.time}
                  </Text>
                </TouchableOpacity>
              </MotiView>
            ))}
          </View>
        </View>
      ),
    },
    {
      id: 'complete',
      title: 'You\'re all set!',
      subtitle: 'Your personalized plan is ready',
      component: (
        <MotiView
          from={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          style={styles.completeContainer}
        >
          <Text style={styles.completeIcon}>🎉</Text>
          <Text style={styles.completeText}>
            We've created a personalized workout plan based on your preferences.
          </Text>
          <Card style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Your Plan Summary</Text>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Goal:</Text>
              <Text style={styles.summaryValue}>
                {fitnessGoals.find(g => g.key === data.fitnessGoal)?.label}
              </Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Level:</Text>
              <Text style={styles.summaryValue}>
                {experienceLevels.find(l => l.key === data.experienceLevel)?.label}
              </Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Frequency:</Text>
              <Text style={styles.summaryValue}>
                {data.workoutDays} days per week
              </Text>
            </View>
          </Card>
        </MotiView>
      ),
    },
  ];

  const isStepValid = () => {
    switch (currentStep) {
      case 0: return true;
      case 1: return data.name && data.age && data.weight && data.height;
      case 2: return data.fitnessGoal;
      case 3: return data.experienceLevel;
      case 4: return data.preferredTime;
      case 5: return true;
      default: return false;
    }
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Complete onboarding
      router.replace('/(tabs)');
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <LinearGradient
      colors={[theme.colors.background, theme.colors.surface]}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <MotiView
              animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
              transition={{ duration: 300 }}
              style={styles.progressFill}
            />
          </View>
          <Text style={styles.progressText}>
            {currentStep + 1} of {steps.length}
          </Text>
        </View>

        {/* Content */}
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <AnimatePresence>
            <MotiView
              key={currentStep}
              from={{ opacity: 0, translateX: 50 }}
              animate={{ opacity: 1, translateX: 0 }}
              exit={{ opacity: 0, translateX: -50 }}
              transition={{ duration: 300 }}
            >
              <Text style={styles.stepTitle}>{steps[currentStep].title}</Text>
              <Text style={styles.stepSubtitle}>{steps[currentStep].subtitle}</Text>
              {steps[currentStep].component}
            </MotiView>
          </AnimatePresence>
        </ScrollView>

        {/* Navigation */}
        <View style={styles.navigation}>
          {currentStep > 0 && (
            <Button
              title="Back"
              variant="outline"
              onPress={handleBack}
              icon={<ChevronLeft size={20} color={theme.colors.primary} />}
            />
          )}
          <Button
            title={currentStep === steps.length - 1 ? 'Get Started' : 'Continue'}
            variant="primary"
            onPress={handleNext}
            disabled={!isStepValid()}
            icon={currentStep === steps.length - 1 ? undefined : <ChevronRight size={20} color={theme.colors.textInverse} />}
            iconPosition="right"
            fullWidth={currentStep === 0}
          />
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
  progressContainer: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
  },
  progressBar: {
    height: 4,
    backgroundColor: theme.colors.border,
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: theme.spacing.sm,
  },
  progressFill: {
    height: '100%',
    backgroundColor: theme.colors.primary,
  },
  progressText: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.regular,
    textAlign: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
  },
  stepTitle: {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize['3xl'],
    fontFamily: theme.typography.fontFamily.bold,
    textAlign: 'center',
    marginBottom: theme.spacing.sm,
  },
  stepSubtitle: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.lg,
    fontFamily: theme.typography.fontFamily.regular,
    textAlign: 'center',
    marginBottom: theme.spacing.xl,
  },
  welcomeContainer: {
    alignItems: 'center',
    gap: theme.spacing.lg,
  },
  welcomeIcon: {
    fontSize: theme.typography.fontSize['6xl'],
  },
  welcomeText: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.regular,
    textAlign: 'center',
    lineHeight: theme.typography.fontSize.md * 1.5,
  },
  featureList: {
    width: '100%',
    gap: theme.spacing.md,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  featureText: {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.regular,
  },
  formContainer: {
    gap: theme.spacing.md,
  },
  inputRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  inputHalf: {
    flex: 1,
  },
  optionsContainer: {
    gap: theme.spacing.sm,
  },
  optionCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    borderWidth: 2,
    borderColor: 'transparent',
    alignItems: 'center',
  },
  selectedOption: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primary + '20',
  },
  optionIcon: {
    fontSize: theme.typography.fontSize['3xl'],
    marginBottom: theme.spacing.sm,
  },
  optionLabel: {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize.lg,
    fontFamily: theme.typography.fontFamily.bold,
    marginBottom: theme.spacing.xs,
  },
  optionDescription: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.regular,
    textAlign: 'center',
  },
  selectedOptionText: {
    color: theme.colors.primary,
  },
  selectedOptionDescription: {
    color: theme.colors.text,
  },
  levelCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  levelLabel: {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize.lg,
    fontFamily: theme.typography.fontFamily.bold,
    marginBottom: theme.spacing.xs,
  },
  levelDescription: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.regular,
  },
  scheduleContainer: {
    gap: theme.spacing.xl,
  },
  workoutDaysContainer: {
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  scheduleLabel: {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize.lg,
    fontFamily: theme.typography.fontFamily.bold,
    textAlign: 'center',
  },
  daysSelector: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  dayButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.surface,
    borderWidth: 2,
    borderColor: theme.colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedDay: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primary,
  },
  dayButtonText: {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.bold,
  },
  selectedDayText: {
    color: theme.colors.textInverse,
  },
  timeContainer: {
    gap: theme.spacing.md,
  },
  timeCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  timeLabel: {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.bold,
    marginBottom: theme.spacing.xs / 2,
  },
  timeDescription: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.regular,
  },
  completeContainer: {
    alignItems: 'center',
    gap: theme.spacing.lg,
  },
  completeIcon: {
    fontSize: theme.typography.fontSize['6xl'],
  },
  completeText: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.regular,
    textAlign: 'center',
    lineHeight: theme.typography.fontSize.md * 1.5,
  },
  summaryCard: {
    width: '100%',
    padding: theme.spacing.lg,
  },
  summaryTitle: {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize.lg,
    fontFamily: theme.typography.fontFamily.bold,
    marginBottom: theme.spacing.md,
    textAlign: 'center',
  },
  summaryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  summaryLabel: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.regular,
  },
  summaryValue: {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.bold,
  },
  navigation: {
    flexDirection: 'row',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.lg,
    gap: theme.spacing.sm,
  },
});
