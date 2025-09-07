import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { MotiView } from 'moti';
import { Check, Star, Crown, Zap, Users, Calendar, Dumbbell, Apple } from 'lucide-react-native';
import { Button } from '../../components/atoms/Button';
import { Card } from '../../components/atoms/Card';
import { theme } from '../../constants/theme';
import { Membership } from '../../types';

const mockMemberships: Membership[] = [
  {
    id: '1',
    name: 'Basic',
    price: 29,
    billingPeriod: 'monthly',
    features: [
      'Access to gym equipment',
      '2 group classes per month',
      'Basic progress tracking',
      'Mobile app access',
      'Locker room access'
    ],
    gymAccess: true,
    classesIncluded: 2,
    personalTraining: 0,
    nutritionSupport: false,
    priority: 1,
  },
  {
    id: '2',
    name: 'Premium',
    price: 59,
    billingPeriod: 'monthly',
    features: [
      'Unlimited gym access',
      'Unlimited group classes',
      'Advanced progress tracking',
      '2 personal training sessions',
      'Nutrition consultation',
      'Priority booking',
      'Guest passes (2/month)'
    ],
    gymAccess: true,
    classesIncluded: 'unlimited',
    personalTraining: 2,
    nutritionSupport: true,
    priority: 2,
  },
  {
    id: '3',
    name: 'Elite',
    price: 99,
    billingPeriod: 'monthly',
    features: [
      'All Premium features',
      '4 personal training sessions',
      'Custom meal planning',
      'Body composition analysis',
      '24/7 gym access',
      'Unlimited guest passes',
      'Recovery services',
      'VIP locker room'
    ],
    gymAccess: true,
    classesIncluded: 'unlimited',
    personalTraining: 4,
    nutritionSupport: true,
    priority: 3,
  },
];

export default function MembershipScreen() {
  const [selectedPlan, setSelectedPlan] = useState<string>('2');
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');

  const getPlanIcon = (planName: string) => {
    switch (planName.toLowerCase()) {
      case 'basic': return <Dumbbell size={24} color={theme.colors.textSecondary} />;
      case 'premium': return <Star size={24} color={theme.colors.primary} />;
      case 'elite': return <Crown size={24} color={theme.colors.warning} />;
      default: return <Dumbbell size={24} color={theme.colors.textSecondary} />;
    }
  };

  const getPlanPrice = (plan: Membership) => {
    const basePrice = plan.price;
    if (billingPeriod === 'yearly') {
      const yearlyPrice = Math.round(basePrice * 12 * 0.85); // 15% discount
      return { price: yearlyPrice, period: 'year', savings: Math.round(basePrice * 12 * 0.15) };
    }
    return { price: basePrice, period: 'month', savings: 0 };
  };

  const getPlanGradient = (planName: string) => {
    switch (planName.toLowerCase()) {
      case 'basic': return [theme.colors.surface, theme.colors.surfaceLight];
      case 'premium': return [theme.colors.primary + '20', theme.colors.primary + '10'];
      case 'elite': return [theme.colors.warning + '20', theme.colors.warning + '10'];
      default: return [theme.colors.surface, theme.colors.surfaceLight];
    }
  };

  return (
    <LinearGradient
      colors={[theme.colors.background, theme.colors.surface]}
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
            <Text style={styles.title}>Membership Plans</Text>
            <Text style={styles.subtitle}>Choose the perfect plan for your fitness journey</Text>
          </MotiView>

          {/* Billing Period Toggle */}
          <MotiView
            from={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 200 }}
            style={styles.billingToggleContainer}
          >
            <View style={styles.billingToggle}>
              <TouchableOpacity
                style={[
                  styles.billingOption,
                  billingPeriod === 'monthly' && styles.activeBillingOption
                ]}
                onPress={() => setBillingPeriod('monthly')}
              >
                <Text style={[
                  styles.billingOptionText,
                  billingPeriod === 'monthly' && styles.activeBillingOptionText
                ]}>
                  Monthly
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.billingOption,
                  billingPeriod === 'yearly' && styles.activeBillingOption
                ]}
                onPress={() => setBillingPeriod('yearly')}
              >
                <Text style={[
                  styles.billingOptionText,
                  billingPeriod === 'yearly' && styles.activeBillingOptionText
                ]}>
                  Yearly
                </Text>
                <View style={styles.savingsBadge}>
                  <Text style={styles.savingsText}>Save 15%</Text>
                </View>
              </TouchableOpacity>
            </View>
          </MotiView>

          {/* Membership Plans */}
          <View style={styles.plansContainer}>
            {mockMemberships.map((plan, index) => {
              const isSelected = selectedPlan === plan.id;
              const priceInfo = getPlanPrice(plan);
              
              return (
                <MotiView
                  key={plan.id}
                  from={{ opacity: 0, translateY: 30 }}
                  animate={{ opacity: 1, translateY: 0 }}
                  transition={{ delay: 300 + index * 150 }}
                  style={[
                    styles.planCard,
                    isSelected && styles.selectedPlanCard
                  ]}
                >
                  <TouchableOpacity
                    onPress={() => setSelectedPlan(plan.id)}
                    style={styles.planTouchable}
                  >
                    <LinearGradient
                      colors={isSelected ? getPlanGradient(plan.name) as any : [theme.colors.surface, theme.colors.surface] as any}
                      style={styles.planGradient}
                    >
                      {/* Plan Header */}
                      <View style={styles.planHeader}>
                        <View style={styles.planTitleContainer}>
                          {getPlanIcon(plan.name)}
                          <Text style={[
                            styles.planName,
                            isSelected && styles.selectedPlanName
                          ]}>
                            {plan.name}
                          </Text>
                          {plan.name === 'Premium' && (
                            <View style={styles.popularBadge}>
                              <Text style={styles.popularText}>Most Popular</Text>
                            </View>
                          )}
                        </View>
                        
                        <View style={styles.priceContainer}>
                          <Text style={[
                            styles.price,
                            isSelected && styles.selectedPrice
                          ]}>
                            ${priceInfo.price}
                          </Text>
                          <Text style={styles.priceUnit}>/{priceInfo.period}</Text>
                          {priceInfo.savings > 0 && (
                            <Text style={styles.savings}>
                              Save ${priceInfo.savings}
                            </Text>
                          )}
                        </View>
                      </View>

                      {/* Plan Features */}
                      <View style={styles.featuresContainer}>
                        {plan.features.map((feature, featureIndex) => (
                          <MotiView
                            key={featureIndex}
                            from={{ opacity: 0, translateX: -10 }}
                            animate={{ opacity: 1, translateX: 0 }}
                            transition={{ delay: 500 + index * 150 + featureIndex * 50 }}
                            style={styles.feature}
                          >
                            <Check 
                              size={16} 
                              color={isSelected ? theme.colors.primary : theme.colors.success} 
                            />
                            <Text style={[
                              styles.featureText,
                              isSelected && styles.selectedFeatureText
                            ]}>
                              {feature}
                            </Text>
                          </MotiView>
                        ))}
                      </View>

                      {/* Plan Stats */}
                      <View style={styles.statsContainer}>
                        <View style={styles.stat}>
                          <Calendar size={16} color={theme.colors.textSecondary} />
                          <Text style={styles.statText}>
                            {typeof plan.classesIncluded === 'number' 
                              ? `${plan.classesIncluded} classes`
                              : 'Unlimited classes'
                            }
                          </Text>
                        </View>
                        <View style={styles.stat}>
                          <Users size={16} color={theme.colors.textSecondary} />
                          <Text style={styles.statText}>
                            {plan.personalTraining} PT sessions
                          </Text>
                        </View>
                      </View>

                      {/* Select Button */}
                      <Button
                        title={isSelected ? 'Selected' : 'Select Plan'}
                        variant={isSelected ? 'primary' : 'outline'}
                        fullWidth
                        onPress={() => setSelectedPlan(plan.id)}
                      />
                    </LinearGradient>
                  </TouchableOpacity>
                </MotiView>
              );
            })}
          </View>

          {/* Additional Benefits */}
          <MotiView
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ delay: 800 }}
            style={styles.benefitsContainer}
          >
            <Card style={styles.benefitsCard}>
              <Text style={styles.benefitsTitle}>All memberships include:</Text>
              <View style={styles.benefitsList}>
                {[
                  { icon: <Zap size={20} color={theme.colors.primary} />, text: 'State-of-the-art equipment' },
                  { icon: <Users size={20} color={theme.colors.accent} />, text: 'Expert trainer guidance' },
                  { icon: <Apple size={20} color={theme.colors.secondary} />, text: 'Nutrition tracking tools' },
                  { icon: <Calendar size={20} color={theme.colors.warning} />, text: 'Flexible scheduling' },
                ].map((benefit, index) => (
                  <MotiView
                    key={index}
                    from={{ opacity: 0, translateX: -10 }}
                    animate={{ opacity: 1, translateX: 0 }}
                    transition={{ delay: 900 + index * 100 }}
                    style={styles.benefit}
                  >
                    {benefit.icon}
                    <Text style={styles.benefitText}>{benefit.text}</Text>
                  </MotiView>
                ))}
              </View>
            </Card>
          </MotiView>

          {/* CTA Button */}
          <MotiView
            from={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1000 }}
            style={styles.ctaContainer}
          >
            <Button
              title="Start Your Journey"
              variant="gradient"
              size="lg"
              fullWidth
              onPress={() => {
                // Handle membership selection
                console.log('Selected plan:', selectedPlan);
              }}
            />
            <Text style={styles.ctaSubtext}>
              Cancel anytime • No hidden fees • 7-day free trial
            </Text>
          </MotiView>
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
  header: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.lg,
    alignItems: 'center',
  },
  title: {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize['3xl'],
    fontFamily: theme.typography.fontFamily.bold,
    marginBottom: theme.spacing.xs,
    textAlign: 'center',
  },
  subtitle: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.regular,
    textAlign: 'center',
  },
  billingToggleContainer: {
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  billingToggle: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.xs,
  },
  billingOption: {
    flex: 1,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    position: 'relative',
  },
  activeBillingOption: {
    backgroundColor: theme.colors.primary,
  },
  billingOptionText: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.medium,
  },
  activeBillingOptionText: {
    color: theme.colors.textInverse,
  },
  savingsBadge: {
    position: 'absolute',
    top: -theme.spacing.xs,
    right: -theme.spacing.xs,
    backgroundColor: theme.colors.warning,
    borderRadius: theme.borderRadius.sm,
    paddingHorizontal: theme.spacing.xs,
    paddingVertical: 2,
  },
  savingsText: {
    color: theme.colors.textInverse,
    fontSize: theme.typography.fontSize.xs,
    fontFamily: theme.typography.fontFamily.bold,
  },
  plansContainer: {
    paddingHorizontal: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  planCard: {
    borderRadius: theme.borderRadius.xl,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedPlanCard: {
    borderColor: theme.colors.primary,
  },
  planTouchable: {
    flex: 1,
  },
  planGradient: {
    padding: theme.spacing.lg,
  },
  planHeader: {
    marginBottom: theme.spacing.lg,
  },
  planTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  planName: {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize.xl,
    fontFamily: theme.typography.fontFamily.bold,
    flex: 1,
  },
  selectedPlanName: {
    color: theme.colors.primary,
  },
  popularBadge: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs / 2,
    borderRadius: theme.borderRadius.sm,
  },
  popularText: {
    color: theme.colors.textInverse,
    fontSize: theme.typography.fontSize.xs,
    fontFamily: theme.typography.fontFamily.bold,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: theme.spacing.xs,
  },
  price: {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize['4xl'],
    fontFamily: theme.typography.fontFamily.bold,
  },
  selectedPrice: {
    color: theme.colors.primary,
  },
  priceUnit: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.regular,
  },
  savings: {
    color: theme.colors.success,
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.medium,
  },
  featuresContainer: {
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.lg,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  featureText: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.regular,
    flex: 1,
  },
  selectedFeatureText: {
    color: theme.colors.text,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  statText: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.regular,
  },
  benefitsContainer: {
    paddingHorizontal: theme.spacing.lg,
    marginVertical: theme.spacing.lg,
  },
  benefitsCard: {
    padding: theme.spacing.lg,
  },
  benefitsTitle: {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize.lg,
    fontFamily: theme.typography.fontFamily.bold,
    marginBottom: theme.spacing.md,
  },
  benefitsList: {
    gap: theme.spacing.md,
  },
  benefit: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  benefitText: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.regular,
    flex: 1,
  },
  ctaContainer: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  ctaSubtext: {
    color: theme.colors.textMuted,
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.regular,
    textAlign: 'center',
  },
});
