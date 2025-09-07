// Type definitions
export type FitnessGoal = 'weight_loss' | 'muscle_gain' | 'strength' | 'endurance' | 'general_fitness';
export type WorkoutCategory = 'strength' | 'cardio' | 'flexibility' | 'sports' | 'recovery';
export type ExperienceLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert';
export type SubscriptionPlan = 'free' | 'basic' | 'premium' | 'elite';
export type ClassStatus = 'upcoming' | 'in_progress' | 'completed' | 'cancelled';

export interface User {
  id: string;
  email: string;
  name: string;
  age: number;
  weight: number;
  height: number;
  fitnessGoal: FitnessGoal;
  createdAt: Date;
}

export interface WorkoutPlan {
  id: string;
  name: string;
  description: string;
  exercises: Exercise[];
  duration: number;
  difficulty: ExperienceLevel;
  category: WorkoutCategory;
}

export interface Exercise {
  id: string;
  name: string;
  description: string;
  muscleGroups: string[];
  equipment: string;
  instructions: string[];
  gifUrl?: string;
  duration?: number; // in minutes
  difficulty?: ExperienceLevel;
  calories?: number;
}

export interface WorkoutSession {
  id: string;
  workoutPlanId: string;
  userId: string;
  startedAt: Date;
  completedAt?: Date;
  exercises: WorkoutExercise[];
}

export interface WorkoutExercise {
  exerciseId: string;
  sets: WorkoutSet[];
}

export interface WorkoutSet {
  weight: number;
  reps: number;
  completed: boolean;
}

export interface HealthMetrics {
  id: string;
  userId: string;
  date: Date;
  weight: number;
  mood: number; // 1-5
  energy: number; // 1-5
  notes?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: Date;
  xp: number;
}


// Extended User type
export interface ExtendedUser extends User {
  profilePhoto?: string;
  bio?: string;
  experienceLevel: ExperienceLevel;
  subscriptionPlan: SubscriptionPlan;
  subscriptionExpiry?: Date;
  preferredWorkoutTime?: string;
  injuries?: string[];
  achievements: string[];
  totalWorkouts: number;
  currentStreak: number;
  longestStreak: number;
  memberSince: Date;
}

// Class and Trainer types
export interface Trainer {
  id: string;
  name: string;
  photo: string;
  bio: string;
  specialties: string[];
  certifications: string[];
  rating: number;
  reviewCount: number;
  yearsExperience: number;
  instagramHandle?: string;
}

export interface GymClass {
  id: string;
  name: string;
  description: string;
  category: WorkoutCategory;
  trainerId: string;
  trainer?: Trainer;
  duration: number; // minutes
  capacity: number;
  enrolled: number;
  waitlist: number;
  startTime: Date;
  endTime: Date;
  location: string;
  equipment: string[];
  difficulty: ExperienceLevel;
  imageUrl: string;
  status: ClassStatus;
  price?: number;
}

export interface ClassBooking {
  id: string;
  userId: string;
  classId: string;
  bookingTime: Date;
  status: 'confirmed' | 'waitlist' | 'cancelled' | 'attended' | 'no_show';
  checkedIn?: boolean;
  checkedInTime?: Date;
  rating?: number;
  review?: string;
}

// Nutrition types
export interface NutritionPlan {
  id: string;
  userId: string;
  dailyCalories: number;
  proteinTarget: number;
  carbTarget: number;
  fatTarget: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Meal {
  id: string;
  name: string;
  description: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  ingredients: string[];
  instructions: string[];
  prepTime: number;
  category: 'breakfast' | 'lunch' | 'dinner' | 'snack' | 'pre_workout' | 'post_workout';
  imageUrl?: string;
  tags: string[];
}

export interface FoodLog {
  id: string;
  userId: string;
  mealId?: string;
  customFood?: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  loggedAt: Date;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
}

// Progress tracking
export interface BodyMeasurement {
  id: string;
  userId: string;
  date: Date;
  weight?: number;
  bodyFat?: number;
  chest?: number;
  waist?: number;
  hips?: number;
  biceps?: number;
  thighs?: number;
  neck?: number;
  photos?: ProgressPhoto[];
}

export interface ProgressPhoto {
  id: string;
  url: string;
  type: 'front' | 'side' | 'back';
  uploadedAt: Date;
}

export interface PersonalRecord {
  id: string;
  userId: string;
  exerciseId: string;
  weight: number;
  reps: number;
  achievedAt: Date;
}

// Membership types
export interface Membership {
  id: string;
  name: string;
  price: number;
  billingPeriod: 'monthly' | 'quarterly' | 'yearly';
  features: string[];
  gymAccess: boolean;
  classesIncluded: number | 'unlimited';
  personalTraining: number;
  nutritionSupport: boolean;
  priority: number;
}

// Notification types
export interface Notification {
  id: string;
  userId: string;
  title: string;
  body: string;
  type: 'workout' | 'class' | 'achievement' | 'social' | 'system';
  read: boolean;
  createdAt: Date;
  data?: any;
}
