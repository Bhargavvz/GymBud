import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { MotiView, AnimatePresence } from 'moti';
import { LinearGradient } from 'expo-linear-gradient';
import { X, AlertCircle, CheckCircle, Info, AlertTriangle } from 'lucide-react-native';
import { theme } from '../../constants/theme';

const { width } = Dimensions.get('window');

interface ModalProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  type?: 'default' | 'success' | 'error' | 'warning' | 'info';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  children: React.ReactNode;
}

const typeConfig = {
  default: {
    iconColor: theme.colors.primary,
    Icon: Info,
  },
  success: {
    iconColor: theme.colors.success,
    Icon: CheckCircle,
  },
  error: {
    iconColor: theme.colors.error,
    Icon: AlertCircle,
  },
  warning: {
    iconColor: theme.colors.warning,
    Icon: AlertTriangle,
  },
  info: {
    iconColor: theme.colors.info,
    Icon: Info,
  },
};

const sizeConfig = {
  sm: width * 0.8,
  md: width * 0.85,
  lg: width * 0.9,
  xl: width * 0.95,
};

export function Modal({
  visible,
  onClose,
  title,
  type = 'default',
  size = 'md',
  children,
}: ModalProps) {
  const { Icon, iconColor } = typeConfig[type];

  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* Backdrop */}
          <MotiView
            from={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={styles.backdrop}
          >
            <TouchableOpacity style={StyleSheet.absoluteFill} onPress={onClose} />
          </MotiView>

          {/* Modal */}
          <MotiView
            from={{ opacity: 0, scale: 0.8, translateY: 50 }}
            animate={{ opacity: 1, scale: 1, translateY: 0 }}
            exit={{ opacity: 0, scale: 0.8, translateY: 50 }}
            transition={{
              type: 'spring',
              damping: 20,
              stiffness: 300,
            }}
            style={[styles.modal, { width: sizeConfig[size] }]}
          >
            <LinearGradient
              colors={[theme.colors.surface, theme.colors.surfaceLight]}
              style={styles.modalContent}
            >
              {/* Header */}
              {title && (
                <View style={styles.header}>
                  <View style={styles.titleContainer}>
                    <Icon size={24} color={iconColor} />
                    <Text style={styles.title}>{title}</Text>
                  </View>
                  <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                    <X size={24} color={theme.colors.textSecondary} />
                  </TouchableOpacity>
                </View>
              )}

              {/* Content */}
              <View style={styles.content}>
                {children}
              </View>
            </LinearGradient>
          </MotiView>
        </>
      )}
    </AnimatePresence>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    zIndex: 1000,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -width * 0.425 }, { translateY: -200 }],
    zIndex: 1001,
  },
  modalContent: {
    borderRadius: theme.borderRadius.xl,
    overflow: 'hidden',
    minHeight: 200,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: theme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  title: {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize.lg,
    fontFamily: theme.typography.fontFamily.bold,
  },
  closeButton: {
    padding: theme.spacing.xs,
  },
  content: {
    padding: theme.spacing.lg,
  },
});
