import { create } from 'zustand';
import { WorkoutPlan, WorkoutSession, Exercise } from '../types';

interface WorkoutState {
  workoutPlans: WorkoutPlan[];
  exercises: Exercise[];
  currentSession: WorkoutSession | null;
  workoutHistory: WorkoutSession[];
  addWorkoutPlan: (plan: WorkoutPlan) => void;
  startWorkout: (planId: string) => void;
  completeWorkout: () => void;
  logExercise: (exerciseId: string, weight: number, reps: number) => void;
}

const mockExercises: Exercise[] = [
  {
    id: '1',
    name: 'Push-ups',
    description: 'Classic bodyweight pushing exercise',
    muscleGroups: ['chest', 'triceps', 'shoulders'],
    equipment: 'bodyweight',
    instructions: ['Start in plank position', 'Lower body to ground', 'Push back up'],
  },
  {
    id: '2',
    name: 'Squats',
    description: 'Fundamental lower body exercise',
    muscleGroups: ['quadriceps', 'glutes', 'hamstrings'],
    equipment: 'bodyweight',
    instructions: ['Stand with feet shoulder-width apart', 'Lower into squat position', 'Return to standing'],
  },
  {
    id: '3',
    name: 'Pull-ups',
    description: 'Upper body pulling exercise',
    muscleGroups: ['lats', 'biceps', 'rear delts'],
    equipment: 'pull-up bar',
    instructions: ['Hang from bar', 'Pull body up until chin over bar', 'Lower with control'],
  },
];

const mockWorkoutPlans: WorkoutPlan[] = [
  {
    id: '1',
    name: 'Push Day',
    description: 'Chest, shoulders, and triceps workout',
    exercises: [mockExercises[0]],
    duration: 45,
    difficulty: 'intermediate',
    category: 'strength',
  },
  {
    id: '2',
    name: 'Full Body Beginner',
    description: 'Complete workout for beginners',
    exercises: mockExercises,
    duration: 30,
    difficulty: 'beginner',
    category: 'strength',
  },
];

export const useWorkoutStore = create<WorkoutState>((set, get) => ({
  workoutPlans: mockWorkoutPlans,
  exercises: mockExercises,
  currentSession: null,
  workoutHistory: [],

  addWorkoutPlan: (plan: WorkoutPlan) => {
    set(state => ({
      workoutPlans: [...state.workoutPlans, plan],
    }));
  },

  startWorkout: (planId: string) => {
    const plan = get().workoutPlans.find(p => p.id === planId);
    if (plan) {
      const session: WorkoutSession = {
        id: Math.random().toString(),
        workoutPlanId: planId,
        userId: '1',
        startedAt: new Date(),
        exercises: plan.exercises.map(exercise => ({
          exerciseId: exercise.id,
          sets: [],
        })),
      };
      set({ currentSession: session });
    }
  },

  completeWorkout: () => {
    const { currentSession, workoutHistory } = get();
    if (currentSession) {
      const completedSession = {
        ...currentSession,
        completedAt: new Date(),
      };
      set({
        currentSession: null,
        workoutHistory: [completedSession, ...workoutHistory],
      });
    }
  },

  logExercise: (exerciseId: string, weight: number, reps: number) => {
    const { currentSession } = get();
    if (currentSession) {
      const updatedSession = { ...currentSession };
      const exerciseIndex = updatedSession.exercises.findIndex(e => e.exerciseId === exerciseId);
      
      if (exerciseIndex !== -1) {
        updatedSession.exercises[exerciseIndex].sets.push({
          weight,
          reps,
          completed: true,
        });
        set({ currentSession: updatedSession });
      }
    }
  },
}));