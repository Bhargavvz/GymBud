export const theme = {
  colors: {
    // Primary colors
    primary: '#00FF88', // Vibrant green - main CTA color
    primaryDark: '#00CC6F',
    primaryLight: '#33FFB3',
    
    // Secondary colors
    secondary: '#FF6B35', // Orange - energy/fire
    secondaryDark: '#E85A2C',
    secondaryLight: '#FF8A5B',
    
    // Accent colors
    accent: '#0099FF', // Blue - water/recovery
    accentDark: '#0077CC',
    accentLight: '#33AAFF',
    
    // Base colors
    background: '#000000',
    surface: '#0A0A0A',
    surfaceLight: '#1A1A1A',
    border: '#2A2A2A',
    borderLight: '#333333',
    
    // Text colors
    text: '#FFFFFF',
    textSecondary: '#CCCCCC',
    textMuted: '#999999',
    textInverse: '#000000',
    
    // Status colors
    success: '#00FF88',
    warning: '#FFB800',
    error: '#FF3B30',
    info: '#0099FF',
    
    // Special colors
    gold: '#FFD700',
    silver: '#C0C0C0',
    bronze: '#CD7F32',
  },
  
  typography: {
    fontFamily: {
      regular: 'Inter_400Regular',
      medium: 'Inter_500Medium',
      bold: 'Inter_700Bold',
    },
    
    fontSize: {
      xs: 12,
      sm: 14,
      md: 16,
      lg: 18,
      xl: 20,
      '2xl': 24,
      '3xl': 30,
      '4xl': 36,
      '5xl': 48,
      '6xl': 60,
    },
    
    lineHeight: {
      tight: 1.1,
      normal: 1.5,
      relaxed: 1.75,
    },
    
    letterSpacing: {
      tight: -0.5,
      normal: 0,
      wide: 0.5,
    },
  },
  
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    '2xl': 48,
    '3xl': 64,
  },
  
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    '2xl': 24,
    full: 999,
  },
  
  shadows: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.18,
      shadowRadius: 1.0,
      elevation: 1,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.23,
      shadowRadius: 2.62,
      elevation: 4,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.30,
      shadowRadius: 4.65,
      elevation: 8,
    },
    glow: {
      shadowColor: '#00FF88',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.25,
      shadowRadius: 8,
      elevation: 4,
    },
  },
  
  animation: {
    timing: {
      fast: 150,
      normal: 300,
      slow: 500,
    },
    
    spring: {
      type: 'spring',
      damping: 15,
      stiffness: 100,
    },
  },
  
  gradients: {
    primary: ['#00FF88', '#00CC6F'],
    secondary: ['#FF6B35', '#E85A2C'],
    dark: ['#1A1A1A', '#000000'],
    surface: ['#0F0F0F', '#0A0A0A'],
    premium: ['#FFD700', '#FFA500'],
    energy: ['#FF6B35', '#FFD700'],
    cool: ['#0099FF', '#00FF88'],
  },
};
