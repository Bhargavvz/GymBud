import { create } from 'zustand';
import { HealthMetrics, Achievement } from '../types';

interface HealthState {
  metrics: HealthMetrics[];
  achievements: Achievement[];
  userLevel: number;
  userXP: number;
  streak: number;
  addHealthMetric: (metric: Omit<HealthMetrics, 'id'>) => void;
  unlockAchievement: (achievementId: string) => void;
  addXP: (amount: number) => void;
}

const mockAchievements: Achievement[] = [
  {
    id: '1',
    title: 'First Workout',
    description: 'Complete your first workout session',
    icon: '💪',
    xp: 50,
  },
  {
    id: '2',
    title: '7-Day Streak',
    description: 'Work out for 7 consecutive days',
    icon: '🔥',
    xp: 100,
  },
  {
    id: '3',
    title: 'Weight Goal',
    description: 'Reach your target weight',
    icon: '🎯',
    xp: 200,
  },
];

export const useHealthStore = create<HealthState>((set, get) => ({
  metrics: [],
  achievements: mockAchievements,
  userLevel: 1,
  userXP: 0,
  streak: 0,

  addHealthMetric: (metric: Omit<HealthMetrics, 'id'>) => {
    const newMetric: HealthMetrics = {
      ...metric,
      id: Math.random().toString(),
    };
    set(state => ({
      metrics: [newMetric, ...state.metrics],
    }));
  },

  unlockAchievement: (achievementId: string) => {
    const { achievements } = get();
    const achievement = achievements.find(a => a.id === achievementId);
    if (achievement && !achievement.unlockedAt) {
      const updatedAchievements = achievements.map(a =>
        a.id === achievementId
          ? { ...a, unlockedAt: new Date() }
          : a
      );
      set({ achievements: updatedAchievements });
      get().addXP(achievement.xp);
    }
  },

  addXP: (amount: number) => {
    const { userXP, userLevel } = get();
    const newXP = userXP + amount;
    const newLevel = Math.floor(newXP / 1000) + 1;
    
    set({
      userXP: newXP,
      userLevel: newLevel > userLevel ? newLevel : userLevel,
    });
  },
}));