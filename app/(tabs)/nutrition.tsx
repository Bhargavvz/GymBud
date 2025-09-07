import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { MotiView } from 'moti';
import { Card } from '../../components/atoms/Card';
import { Button } from '../../components/atoms/Button';
import { Plus, Apple, Coffee, Utensils, Cookie } from 'lucide-react-native';

export default function NutritionScreen() {
  const meals = [
    { 
      name: 'Breakfast', 
      icon: <Coffee size={24} color="#00ff88" />, 
      calories: 450, 
      logged: true 
    },
    { 
      name: 'Lunch', 
      icon: <Utensils size={24} color="#0099ff" />, 
      calories: 0, 
      logged: false 
    },
    { 
      name: 'Dinner', 
      icon: <Apple size={24} color="#ff6b35" />, 
      calories: 0, 
      logged: false 
    },
    { 
      name: 'Snacks', 
      icon: <Cookie size={24} color="#ffd700" />, 
      calories: 120, 
      logged: true 
    },
  ];

  const totalCalories = meals.reduce((sum, meal) => sum + meal.calories, 0);
  const targetCalories = 2200;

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
            <Text style={styles.title}>Nutrition</Text>
            <TouchableOpacity>
              <Plus size={24} color="#00ff88" />
            </TouchableOpacity>
          </MotiView>

          {/* Daily Overview */}
          <Card variant="gradient">
            <Text style={styles.sectionTitle}>Today&apos;s Overview</Text>
            <View style={styles.calorieProgress}>
              <Text style={styles.calorieText}>{totalCalories}</Text>
              <Text style={styles.calorieLabel}>/ {targetCalories} kcal</Text>
            </View>
            <View style={styles.progressBar}>
              <MotiView
                from={{ width: 0 }}
                animate={{ width: `${Math.min((totalCalories / targetCalories) * 100, 100)}%` }}
                transition={{ delay: 500, duration: 1000 }}
                style={styles.progressFill}
              />
            </View>
            
            {/* Macro Breakdown */}
            <View style={styles.macros}>
              <View style={styles.macro}>
                <Text style={styles.macroValue}>45g</Text>
                <Text style={styles.macroLabel}>Protein</Text>
              </View>
              <View style={styles.macro}>
                <Text style={styles.macroValue}>120g</Text>
                <Text style={styles.macroLabel}>Carbs</Text>
              </View>
              <View style={styles.macro}>
                <Text style={styles.macroValue}>28g</Text>
                <Text style={styles.macroLabel}>Fats</Text>
              </View>
            </View>
          </Card>

          {/* Meals */}
          <View style={styles.mealsSection}>
            <Text style={styles.sectionTitle}>Meals</Text>
            {meals.map((meal, index) => (
              <MotiView
                key={meal.name}
                from={{ opacity: 0, translateX: -20 }}
                animate={{ opacity: 1, translateX: 0 }}
                transition={{ delay: 600 + index * 100 }}
              >
                <TouchableOpacity>
                  <Card>
                    <View style={styles.mealCard}>
                      <View style={styles.mealInfo}>
                        {meal.icon}
                        <View style={styles.mealDetails}>
                          <Text style={styles.mealName}>{meal.name}</Text>
                          {meal.logged ? (
                            <Text style={styles.mealCalories}>{meal.calories} kcal</Text>
                          ) : (
                            <Text style={styles.mealEmpty}>Not logged</Text>
                          )}
                        </View>
                      </View>
                      {!meal.logged && (
                        <Button
                          title="Add"
                          variant="outline"
                          size="sm"
                          onPress={() => {}}
                        />
                      )}
                    </View>
                  </Card>
                </TouchableOpacity>
              </MotiView>
            ))}
          </View>

          {/* Water Intake */}
          <Card>
            <Text style={styles.sectionTitle}>Water Intake</Text>
            <View style={styles.waterSection}>
              <Text style={styles.waterText}>6 / 8 glasses</Text>
              <View style={styles.waterDots}>
                {Array.from({ length: 8 }).map((_, index) => (
                  <MotiView
                    key={index}
                    from={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 800 + index * 50 }}
                    style={[
                      styles.waterDot,
                      index < 6 && styles.waterDotFilled
                    ]}
                  />
                ))}
              </View>
            </View>
          </Card>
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
  sectionTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  calorieProgress: {
    alignItems: 'center',
    marginBottom: 16,
  },
  calorieText: {
    color: '#00ff88',
    fontSize: 36,
    fontWeight: 'bold',
  },
  calorieLabel: {
    color: '#999',
    fontSize: 14,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#333',
    borderRadius: 4,
    marginBottom: 20,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#00ff88',
  },
  macros: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  macro: {
    alignItems: 'center',
  },
  macroValue: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  macroLabel: {
    color: '#999',
    fontSize: 12,
    marginTop: 4,
  },
  mealsSection: {
    marginVertical: 16,
  },
  mealCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  mealInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  mealDetails: {
    marginLeft: 12,
    flex: 1,
  },
  mealName: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  mealCalories: {
    color: '#00ff88',
    fontSize: 14,
  },
  mealEmpty: {
    color: '#999',
    fontSize: 14,
  },
  waterSection: {
    alignItems: 'center',
  },
  waterText: {
    color: '#0099ff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  waterDots: {
    flexDirection: 'row',
    gap: 8,
  },
  waterDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#333',
  },
  waterDotFilled: {
    backgroundColor: '#0099ff',
  },
});