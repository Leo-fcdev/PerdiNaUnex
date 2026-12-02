import React from 'react';
import {
  Image,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, radii, shadows } from '../styles/theme';
import { Item } from '../types';
import { StatusBadge, TypeBadge } from './StatusBadge';

interface ItemCardProps {
  item: Item;
  onPress: (item: Item) => void;
  style?: StyleProp<ViewStyle>;
}

export const ItemCard: React.FC<ItemCardProps> = ({ item, onPress, style }) => {
  return (
    <Pressable
      onPress={() => onPress(item)}
      accessibilityRole="button"
      accessibilityLabel={`Abrir detalhes de ${item.name}`}
      style={({ pressed }) => [
        styles.card,
        shadows.card,
        pressed && styles.pressed,
        style,
      ]}
    >
      <View style={styles.imageContainer}>
        {item.image ? (
          <Image source={item.image} style={styles.image} resizeMode="cover" />
        ) : (
          <View style={styles.placeholder}>
            <Ionicons name="image-outline" size={32} color={colors.textMuted} />
            <Text style={styles.placeholderText}>Foto do item</Text>
          </View>
        )}
        <View style={styles.typeOverlay}>
          <TypeBadge type={item.type} />
        </View>
      </View>

      <View style={styles.body}>
        <View style={styles.categoryRow}>
          <Text style={styles.categoryText}>{item.category}</Text>
          <Text style={styles.dateText}>{item.date}</Text>
        </View>

        <Text style={styles.title} numberOfLines={2}>
          {item.name}
        </Text>

        <View style={styles.locationRow}>
          <Ionicons name="location-outline" size={14} color={colors.textSecondary} />
          <Text style={styles.locationText} numberOfLines={1}>
            {item.location}
          </Text>
        </View>

        <View style={styles.footer}>
          <StatusBadge status={item.status} />
          <View style={styles.detailLink}>
            <Text style={styles.detailLinkText}>Ver detalhes</Text>
            <Ionicons name="chevron-forward" size={14} color={colors.navy} />
          </View>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  pressed: {
    opacity: 0.92,
    transform: [{ scale: 0.99 }],
  },
  imageContainer: {
    width: '100%',
    height: 168,
    backgroundColor: colors.imagePlaceholder,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  placeholderText: {
    fontFamily: fonts.bodyRegular,
    fontSize: 12,
    color: colors.textMuted,
  },
  typeOverlay: {
    position: 'absolute',
    top: 10,
    left: 10,
  },
  body: {
    padding: 14,
    gap: 6,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  categoryText: {
    fontFamily: fonts.bodyBold,
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    color: colors.textMuted,
  },
  dateText: {
    fontFamily: fonts.bodyRegular,
    fontSize: 12,
    color: colors.textMuted,
  },
  title: {
    fontFamily: fonts.headingSemiBold,
    fontSize: 16,
    lineHeight: 22,
    color: colors.navy,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  locationText: {
    flex: 1,
    fontFamily: fonts.bodyRegular,
    fontSize: 13,
    color: colors.textSecondary,
  },
  footer: {
    marginTop: 8,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: colors.surfaceMuted,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  detailLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  detailLinkText: {
    fontFamily: fonts.bodyBold,
    fontSize: 12,
    color: colors.navy,
  },
});
