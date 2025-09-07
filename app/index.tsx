import React, { useEffect } from 'react';
import { router } from 'expo-router';
import { useAuthStore } from '../store/useAuthStore';

export default function Index() {
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated) {
      router.replace('/(tabs)');
    } else {
      router.replace('/(auth)/welcome');
    }
  }, [isAuthenticated]);

  return null;
}