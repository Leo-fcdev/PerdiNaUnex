import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts, radii } from '../styles/theme';
import { ItemStatus, ItemType } from '../types';

interface TypeBadgeProps {
  type: ItemType;
}

export const TypeBadge: React.FC<TypeBadgeProps> = ({ type }) => {
  const isFound = type === 'encontrado';
  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: isFound ? colors.badgeEncontradoBg : colors.badgePerdidoBg,
        },
      ]}
    >
      <View
        style={[
          styles.dot,
          { backgroundColor: isFound ? colors.limeDark : colors.danger },
        ]}
      />
      <Text
        style={[
          styles.label,
          { color: isFound ? colors.badgeEncontradoText : colors.badgePerdidoText },
        ]}
      >
        {isFound ? 'Encontrado' : 'Perdido'}
      </Text>
    </View>
  );
};

interface StatusBadgeProps {
  status: ItemStatus;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const config: Record<
    ItemStatus,
    { label: string; bg: string; color: string; border?: string }
  > = {
    no_balcao: {
      label: 'No balcão',
      bg: colors.badgeBalcaoBg,
      color: colors.badgeBalcaoText,
    },
    em_verificacao: {
      label: 'Em verificação',
      bg: colors.badgeVerificacaoBg,
      color: colors.navy,
      border: colors.badgeVerificacaoBorder,
    },
    procurando: {
      label: 'Procurando',
      bg: colors.badgeBalcaoBg,
      color: colors.textSecondary,
    },
    devolvido: {
      label: 'Devolvido',
      bg: colors.badgeDevolvidoBg,
      color: colors.badgeDevolvidoText,
    },
  };

  const current = config[status];

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: current.bg,
          borderWidth: current.border ? 1 : 0,
          borderColor: current.border || 'transparent',
        },
      ]}
    >
      <Text style={[styles.label, { color: current.color }]}>{current.label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radii.pill,
    gap: 5,
    alignSelf: 'flex-start',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  label: {
    fontFamily: fonts.bodyBold,
    fontSize: 11,
    lineHeight: 14,
  },
});
