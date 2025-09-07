---
description: Repository Information Overview
alwaysApply: true
---

# GymBud Mobile Application Information

## Summary
GymBud is a React Native mobile application built with Expo for fitness tracking and workout management. The app allows users to track workouts, monitor progress, manage nutrition, and maintain a user profile.

## Structure
- **app/**: Main application code using Expo Router for navigation
  - **(auth)/**: Authentication screens (login, signup, welcome)
  - **(tabs)/**: Main app tabs (home, workouts, nutrition, progress, profile)
- **components/**: UI components organized using atomic design
  - **atoms/**: Basic UI elements (Button, Card, Input)
  - **molecules/**: Composite components (WorkoutCard, ProgressChart)
- **store/**: State management using Zustand
- **hooks/**: Custom React hooks
- **assets/**: Images and other static assets
- **types/**: TypeScript type definitions

## Language & Runtime
**Language**: TypeScript/JavaScript
**Version**: TypeScript 5.8.3
**Framework**: React Native 0.79.5 with Expo 53
**Build System**: Metro bundler
**Package Manager**: npm

## Dependencies
**Main Dependencies**:
- expo-router: 5.1.5 (File-based routing)
- react: 19.0.0
- react-native: 0.79.5
- zustand: 5.0.8 (State management)
- react-native-chart-kit: 6.12.0 (Data visualization)
- expo-notifications: 0.31.4
- moti: 0.30.0 (Animations)

**Development Dependencies**:
- typescript: 5.8.3
- eslint: 9.0.0
- @babel/core: 7.25.2

## Build & Installation
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for web
npm run build:web
```

## Main Entry Points
**Application Entry**: expo-router/entry (defined in package.json)
**Router Configuration**: app/_layout.tsx
**Initial Route Logic**: app/index.tsx (redirects to auth or tabs based on authentication)
**Authentication Flow**: Managed by useAuthStore.ts using Zustand

## Features
- Authentication system with login/signup
- Tab-based navigation
- Workout tracking
- Progress visualization with charts
- User profile management
- Fitness goal tracking