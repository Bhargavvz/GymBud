import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { MotiView } from 'moti';
import { Button } from '../../components/atoms/Button';
import { Input } from '../../components/atoms/Input';
import { Card } from '../../components/atoms/Card';
import { useAuthStore } from '../../store/useAuthStore';
import { router } from 'expo-router';
import { Mail, Lock, User, ArrowLeft } from 'lucide-react-native';
import { FitnessGoal } from '../../types';

export default function SignupScreen() {
  const { register, isLoading } = useAuthStore();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    age: '',
    weight: '',
    height: '',
    fitnessGoal: 'general_fitness' as FitnessGoal,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const fitnessGoals = [
    { key: 'weight_loss', label: 'Weight Loss', color: '#ff6b35' },
    { key: 'muscle_gain', label: 'Muscle Gain', color: '#00ff88' },
    { key: 'strength', label: 'Strength', color: '#0099ff' },
    { key: 'endurance', label: 'Endurance', color: '#ffd700' },
    { key: 'general_fitness', label: 'General Fitness', color: '#9333ea' },
  ];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.includes('@')) newErrors.email = 'Valid email required';
    if (formData.password.length < 6) newErrors.password = 'Password must be 6+ characters';
    if (!formData.age || parseInt(formData.age) < 13) newErrors.age = 'Valid age required';
    if (!formData.weight || parseFloat(formData.weight) <= 0) newErrors.weight = 'Valid weight required';
    if (!formData.height || parseInt(formData.height) <= 0) newErrors.height = 'Valid height required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignup = async () => {
    if (!validateForm()) return;
    
    try {
      await register({
        name: formData.name,
        email: formData.email,
        age: parseInt(formData.age),
        weight: parseFloat(formData.weight),
        height: parseInt(formData.height),
        fitnessGoal: formData.fitnessGoal,
      });
      router.replace('/(tabs)');
    } catch {
      Alert.alert('Error', 'Failed to create account');
    }
  };

  return (
    <LinearGradient
      colors={['#000000', '#1a1a1a']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <MotiView
          from={{ opacity: 0, translateX: -20 }}
          animate={{ opacity: 1, translateX: 0 }}
          style={styles.header}
        >
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <ArrowLeft size={24} color="#ffffff" />
          </TouchableOpacity>
        </MotiView>

        <View style={styles.content}>
          {/* Title */}
          <MotiView
            from={{ opacity: 0, translateY: -20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ delay: 200 }}
            style={styles.titleContainer}
          >
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>Join thousands achieving their fitness goals</Text>
          </MotiView>

          {/* Signup Form */}
          <MotiView
            from={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 400 }}
          >
            <Card>
              <Input
                label="Full Name"
                value={formData.name}
                onChangeText={(text) => setFormData(prev => ({ ...prev, name: text }))}
                placeholder="Enter your full name"
                error={errors.name}
                icon={<User size={20} color="#999" />}
              />
              <Input
                label="Email"
                value={formData.email}
                onChangeText={(text) => setFormData(prev => ({ ...prev, email: text }))}
                placeholder="Enter your email"
                keyboardType="email-address"
                autoCapitalize="none"
                error={errors.email}
                icon={<Mail size={20} color="#999" />}
              />
              <Input
                label="Password"
                value={formData.password}
                onChangeText={(text) => setFormData(prev => ({ ...prev, password: text }))}
                placeholder="Create a password"
                secureTextEntry
                error={errors.password}
                icon={<Lock size={20} color="#999" />}
              />
              
              <View style={styles.statsRow}>
                <View style={styles.statInput}>
                  <Input
                    label="Age"
                    value={formData.age}
                    onChangeText={(text) => setFormData(prev => ({ ...prev, age: text }))}
                    placeholder="Age"
                    keyboardType="numeric"
                    error={errors.age}
                  />
                </View>
                <View style={styles.statInput}>
                  <Input
                    label="Weight (kg)"
                    value={formData.weight}
                    onChangeText={(text) => setFormData(prev => ({ ...prev, weight: text }))}
                    placeholder="Weight"
                    keyboardType="numeric"
                    error={errors.weight}
                  />
                </View>
                <View style={styles.statInput}>
                  <Input
                    label="Height (cm)"
                    value={formData.height}
                    onChangeText={(text) => setFormData(prev => ({ ...prev, height: text }))}
                    placeholder="Height"
                    keyboardType="numeric"
                    error={errors.height}
                  />
                </View>
              </View>

              {/* Fitness Goals */}
              <Text style={styles.goalLabel}>Fitness Goal</Text>
              <View style={styles.goalsContainer}>
                {fitnessGoals.map((goal, index) => (
                  <MotiView
                    key={goal.key}
                    from={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 600 + index * 50 }}
                  >
                    <TouchableOpacity
                      style={[
                        styles.goalChip,
                        formData.fitnessGoal === goal.key && styles.goalChipActive,
                        { borderColor: goal.color }
                      ]}
                      onPress={() => setFormData(prev => ({ ...prev, fitnessGoal: goal.key as FitnessGoal }))}
                    >
                      <Text style={[
                        styles.goalText,
                        formData.fitnessGoal === goal.key && styles.goalTextActive,
                        { color: formData.fitnessGoal === goal.key ? '#000' : goal.color }
                      ]}>
                        {goal.label}
                      </Text>
                    </TouchableOpacity>
                  </MotiView>
                ))}
              </View>
              
              <Button
                title={isLoading ? "Creating Account..." : "Create Account"}
                variant="primary"
                size="lg"
                onPress={handleSignup}
                disabled={isLoading}
              />
            </Card>
          </MotiView>

          {/* Login Link */}
          <MotiView
            from={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 800 }}
            style={styles.loginContainer}
          >
            <Text style={styles.loginText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
              <Text style={styles.loginLink}>Sign In</Text>
            </TouchableOpacity>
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
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    padding: 8,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  titleContainer: {
    marginBottom: 40,
  },
  title: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitle: {
    color: '#999',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 8,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statInput: {
    flex: 1,
  },
  goalLabel: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '500',
    marginTop: 16,
    marginBottom: 12,
  },
  goalsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 24,
  },
  goalChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 2,
    backgroundColor: 'transparent',
  },
  goalChipActive: {
    backgroundColor: '#00ff88',
  },
  goalText: {
    fontSize: 14,
    fontWeight: '600',
  },
  goalTextActive: {
    color: '#000000',
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  loginText: {
    color: '#999',
    fontSize: 16,
  },
  loginLink: {
    color: '#00ff88',
    fontSize: 16,
    fontWeight: '600',
  },
});