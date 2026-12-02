import React, { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CategoryChip } from '../components/CategoryChip';
import { ItemCard } from '../components/ItemCard';
import { Logo } from '../components/Logo';
import { SearchBar } from '../components/SearchBar';
import { useItems } from '../context/ItemsContext';
import { CATEGORIES } from '../data/mockItems';
import { breakpoints, colors, fonts, radii, shadows } from '../styles/theme';
import { Category, Item, ItemType, RouteState } from '../types';

interface HomeScreenProps {
  onNavigate: (route: RouteState) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate }) => {
  const { width } = useWindowDimensions();
  const isDesktop = width >= breakpoints.tablet;
  const columns = width >= breakpoints.desktop ? 3 : width >= breakpoints.tablet ? 2 : 1;

  const { items, claims } = useItems();
  const [quickQuery, setQuickQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'Todos'>('Todos');

  const stats = useMemo(() => {
    const found = items.filter((i) => i.type === 'encontrado').length;
    const lost = items.filter((i) => i.type === 'perdido').length;
    const returned = items.filter((i) => i.status === 'devolvido').length;
    return { found, lost, returned };
  }, [items]);

  const recentItems = useMemo(() => {
    const filtered =
      selectedCategory === 'Todos'
        ? items
        : items.filter((item) => item.category === selectedCategory);
    return filtered.slice(0, isDesktop ? 6 : 6);
  }, [items, selectedCategory, isDesktop]);

  const handleOpenSearch = () => {
    onNavigate({
      name: 'Search',
      params: {
        initialQuery: quickQuery.trim(),
        initialCategory: selectedCategory,
      },
    });
  };

  const handleQuickRegister = (type: ItemType) => {
    onNavigate({
      name: 'Register',
      params: { initialType: type },
    });
  };

  const handleOpenItem = (item: Item) => {
    onNavigate({
      name: 'Details',
      params: { itemId: item.id },
    });
  };

  const cardWidthPercent = columns === 3 ? '31.8%' : columns === 2 ? '48.5%' : '100%';

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={[
        styles.content,
        isDesktop ? styles.contentDesktop : styles.contentMobile,
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* Cabeçalho mobile com logo e atalho de solicitações */}
      {!isDesktop && (
        <View style={styles.mobileHeader}>
          <Logo variant="light" size="md" />
          <Pressable
            onPress={() => onNavigate({ name: 'Requests' })}
            accessibilityRole="button"
            accessibilityLabel="Ver minhas solicitações"
            style={styles.bellButton}
          >
            <Ionicons name="notifications-outline" size={20} color={colors.navy} />
            {claims.length > 0 && <View style={styles.bellDot} />}
          </Pressable>
        </View>
      )}

      {/* Saudação e subtítulo */}
      <View style={styles.heroHeader}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.greeting, isDesktop && styles.greetingDesktop]}>
            Olá, comunidade Unex!
          </Text>
          <Text style={styles.subtitle}>
            Perdeu ou achou algum objeto no campus? Consulte ou registre em segundos.
          </Text>
        </View>
        {isDesktop && (
          <View style={styles.statsRow}>
            <View style={styles.statPill}>
              <Text style={styles.statNumber}>{stats.found}</Text>
              <Text style={styles.statLabel}>Encontrados</Text>
            </View>
            <View style={styles.statPill}>
              <Text style={styles.statNumber}>{stats.lost}</Text>
              <Text style={styles.statLabel}>Perdidos</Text>
            </View>
            <View style={[styles.statPill, styles.statPillLime]}>
              <Text style={styles.statNumber}>{stats.returned}</Text>
              <Text style={styles.statLabel}>Devolvidos</Text>
            </View>
          </View>
        )}
      </View>

      {/* Campo de pesquisa em destaque */}
      <View style={styles.searchRow}>
        <View style={{ flex: 1 }}>
          <SearchBar
            value={quickQuery}
            onChangeText={setQuickQuery}
            placeholder="Buscar por objeto ou local (ex.: mochila, biblioteca...)"
            onSubmitEditing={handleOpenSearch}
          />
        </View>
        <Pressable
          onPress={handleOpenSearch}
          accessibilityRole="button"
          accessibilityLabel="Pesquisar"
          style={({ pressed }) => [styles.searchBtn, pressed && { opacity: 0.86 }]}
        >
          <Ionicons name="arrow-forward" size={20} color={colors.surface} />
        </Pressable>
      </View>

      {/* Cards de ação rápida fiéis ao Figma: Perdi algo (Navy) e Achei algo (Lime) */}
      <View style={styles.quickActionsRow}>
        <Pressable
          onPress={() => handleQuickRegister('perdido')}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.actionCard,
            styles.actionCardNavy,
            shadows.card,
            pressed && styles.pressed,
          ]}
        >
          <View style={[styles.actionIconCircle, styles.actionIconOnNavy]}>
            <Ionicons name="search" size={20} color={colors.lime} />
          </View>
          <Text style={styles.actionTitleLight}>Perdi algo</Text>
          <Text style={styles.actionSubLight}>Registre e seja avisado no campus</Text>
        </Pressable>

        <Pressable
          onPress={() => handleQuickRegister('encontrado')}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.actionCard,
            styles.actionCardLime,
            shadows.card,
            pressed && styles.pressed,
          ]}
        >
          <View style={[styles.actionIconCircle, styles.actionIconOnLime]}>
            <Ionicons name="camera-outline" size={20} color={colors.navy} />
          </View>
          <Text style={styles.actionTitleDark}>Achei algo</Text>
          <Text style={styles.actionSubDark}>Cadastre com foto em poucos passos</Text>
        </Pressable>
      </View>

      {/* Categorias de objetos */}
      <View style={styles.sectionBlock}>
        <Text style={styles.sectionSmallTitle}>Categorias</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          <CategoryChip
            label="Todos"
            selected={selectedCategory === 'Todos'}
            onPress={() => setSelectedCategory('Todos')}
          />
          {CATEGORIES.map((category) => (
            <CategoryChip
              key={category}
              label={category}
              selected={selectedCategory === category}
              onPress={() => setSelectedCategory(category)}
            />
          ))}
        </ScrollView>
      </View>

      {/* Objetos cadastrados recentemente */}
      <View style={styles.sectionBlock}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Objetos recentes</Text>
          <Pressable
            onPress={() =>
              onNavigate({
                name: 'Search',
                params: { initialCategory: selectedCategory },
              })
            }
            accessibilityRole="button"
          >
            <Text style={styles.seeAllLink}>Ver todos ({items.length})</Text>
          </Pressable>
        </View>

        {recentItems.length === 0 ? (
          <View style={styles.emptyBox}>
            <Ionicons name="folder-open-outline" size={32} color={colors.textMuted} />
            <Text style={styles.emptyTitle}>Nenhum objeto nesta categoria</Text>
            <Text style={styles.emptyText}>
              Selecione outra categoria ou cadastre um novo registro.
            </Text>
          </View>
        ) : (
          <View style={styles.grid}>
            {recentItems.map((item) => (
              <View key={item.id} style={{ width: cardWidthPercent }}>
                <ItemCard item={item} onPress={handleOpenItem} />
              </View>
            ))}
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingBottom: 32,
  },
  contentMobile: {
    paddingHorizontal: 16,
    paddingTop: 14,
  },
  contentDesktop: {
    paddingHorizontal: 32,
    paddingTop: 28,
  },
  mobileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  bellButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  bellDot: {
    position: 'absolute',
    top: 9,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.lime,
    borderWidth: 1.5,
    borderColor: colors.surface,
  },
  heroHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 16,
    marginBottom: 18,
  },
  greeting: {
    fontFamily: fonts.headingBold,
    fontSize: 22,
    lineHeight: 28,
    color: colors.navy,
  },
  greetingDesktop: {
    fontSize: 28,
    lineHeight: 34,
  },
  subtitle: {
    fontFamily: fonts.bodyRegular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  statPill: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    paddingHorizontal: 14,
    paddingVertical: 10,
    minWidth: 96,
  },
  statPillLime: {
    backgroundColor: colors.limeSoft,
    borderColor: colors.lime,
  },
  statNumber: {
    fontFamily: fonts.headingBold,
    fontSize: 18,
    color: colors.navy,
  },
  statLabel: {
    fontFamily: fonts.bodyMedium,
    fontSize: 11,
    color: colors.textSecondary,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 18,
  },
  searchBtn: {
    width: 48,
    height: 48,
    borderRadius: radii.md,
    backgroundColor: colors.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickActionsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  actionCard: {
    flex: 1,
    borderRadius: radii.lg,
    padding: 16,
    minHeight: 124,
    justifyContent: 'space-between',
  },
  actionCardNavy: {
    backgroundColor: colors.navy,
  },
  actionCardLime: {
    backgroundColor: colors.lime,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }],
  },
  actionIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  actionIconOnNavy: {
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  actionIconOnLime: {
    backgroundColor: 'rgba(20,19,60,0.12)',
  },
  actionTitleLight: {
    fontFamily: fonts.headingBold,
    fontSize: 17,
    color: colors.textOnNavy,
  },
  actionSubLight: {
    fontFamily: fonts.bodyRegular,
    fontSize: 12,
    color: 'rgba(255,255,255,0.75)',
    marginTop: 3,
  },
  actionTitleDark: {
    fontFamily: fonts.headingBold,
    fontSize: 17,
    color: colors.navy,
  },
  actionSubDark: {
    fontFamily: fonts.bodyRegular,
    fontSize: 12,
    color: 'rgba(20,19,60,0.78)',
    marginTop: 3,
  },
  sectionBlock: {
    marginBottom: 22,
  },
  sectionSmallTitle: {
    fontFamily: fonts.headingSemiBold,
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 10,
  },
  chipsRow: {
    gap: 8,
    paddingRight: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  sectionTitle: {
    fontFamily: fonts.headingBold,
    fontSize: 18,
    color: colors.navy,
  },
  seeAllLink: {
    fontFamily: fonts.bodyBold,
    fontSize: 13,
    color: colors.navy,
    textDecorationLine: 'underline',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  emptyBox: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 32,
    alignItems: 'center',
    gap: 6,
  },
  emptyTitle: {
    fontFamily: fonts.headingSemiBold,
    fontSize: 15,
    color: colors.navy,
    marginTop: 4,
  },
  emptyText: {
    fontFamily: fonts.bodyRegular,
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
