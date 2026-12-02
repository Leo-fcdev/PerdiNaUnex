import React from 'react';
import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radii, typography } from '../styles/theme';

type ButtonVariant = 'primary' | 'lime' | 'outline';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  icon?: keyof typeof Ionicons.glyphMap;
  fullWidth?: boolean;
  disabled?: boolean;
  compact?: boolean;
  style?: StyleProp<ViewStyle>;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  icon,
  fullWidth = false,
  disabled = false,
  compact = false,
  style,
}) => {
  const containerStyle =
    variant === 'lime'
      ? styles.lime
      : variant === 'outline'
      ? styles.outline
      : styles.primary;

  const textColor =
    variant === 'lime'
      ? colors.textOnLime
      : variant === 'outline'
      ? colors.navy
      : colors.textOnNavy;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={title}
      style={({ pressed }) => [
        styles.base,
        compact && styles.compact,
        containerStyle,
        fullWidth && styles.fullWidth,
        disabled && styles.disabled,
        pressed && !disabled && styles.pressed,
        style,
      ]}
    >
      <View style={styles.content}>
        {icon && <Ionicons name={icon} size={compact ? 16 : 18} color={textColor} />}
        <Text style={[styles.label, compact && styles.compactLabel, { color: textColor }]}>
          {title}
        </Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    minHeight: 48,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: radii.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  compact: {
    minHeight: 38,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  fullWidth: {
    width: '100%',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  primary: {
    backgroundColor: colors.navy,
  },
  lime: {
    backgroundColor: colors.lime,
  },
  outline: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.borderStrong,
  },
  disabled: {
    opacity: 0.5,
  },
  pressed: {
    opacity: 0.86,
    transform: [{ scale: 0.99 }],
  },
  label: {
    ...typography.button,
  },
  compactLabel: {
    fontSize: 13,
  },
});
