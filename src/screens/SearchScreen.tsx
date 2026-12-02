import React, { useEffect, useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '../components/Button';
import { CategoryChip } from '../components/CategoryChip';
import { ItemCard } from '../components/ItemCard';
import { SearchBar } from '../components/SearchBar';
import { useItems } from '../context/ItemsContext';
import { CATEGORIES } from '../data/mockItems';
import { breakpoints, colors, fonts, radii } from '../styles/theme';
import { Category, Item, ItemType, RouteState } from '../types';

interface SearchScreenProps {
  initialQuery?: string;
  initialCategory?: Category | 'Todos';
  onNavigate: (route: RouteState) => void;
}

export const SearchScreen: React.FC<SearchScreenProps> = ({
  initialQuery = '',
  initialCategory = 'Todos',
  onNavigate,
}) => {
  const { width } = useWindowDimensions();
  const isDesktop = width >= breakpoints.tablet;
  const columns = width >= breakpoints.desktop ? 3 : width >= breakpoints.tablet ? 2 : 1;

  const { items } = useItems();
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<Category | 'Todos'>(initialCategory);
  const [selectedType, setSelectedType] = useState<'todos' | ItemType>('todos');

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  const counts = useMemo(
    () => ({
      todos: items.length,
      encontrado: items.filter((i) => i.type === 'encontrado').length,
      perdido: items.filter((i) => i.type === 'perdido').length,
    }),
    [items]
  );

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchesType = selectedType === 'todos' || item.type === selectedType;
      const matchesCategory =
        selectedCategory === 'Todos' || item.category === selectedCategory;
      const matchesQuery =
        normalized.length === 0 ||
        item.name.toLowerCase().includes(normalized) ||
        item.description.toLowerCase().includes(normalized) ||
        item.location.toLowerCase().includes(normalized) ||
        item.category.toLowerCase().includes(normalized);
      return matchesType && matchesCategory && matchesQuery;
    });
  }, [items, query, selectedType, selectedCategory]);

  const handleResetFilters = () => {
    setQuery('');
    setSelectedCategory('Todos');
    setSelectedType('todos');
  };

  const handleOpenItem = (item: Item) => {
    onNavigate({ name: 'Details', params: { itemId: item.id } });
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
      <View style={styles.headerRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Pesquisar objetos</Text>
          <Text style={styles.subtitle}>
            Filtre por nome, descrição, categoria ou tipo de registro no campus.
          </Text>
        </View>
        {isDesktop && (
          <Button
            title="Cadastrar objeto"
            variant="lime"
            icon="add"
            onPress={() => onNavigate({ name: 'Register' })}
          />
        )}
      </View>

      {/* Busca */}
      <View style={styles.searchBox}>
        <SearchBar
          value={query}
          onChangeText={setQuery}
          placeholder="Pesquisar por nome, descrição ou local..."
        />
      </View>

      {/* Diferenciação entre Todos, Encontrados e Perdidos */}
      <View style={styles.segmentedRow}>
        {(
          [
            { key: 'todos', label: `Todos (${counts.todos})` },
            { key: 'encontrado', label: `Encontrados (${counts.encontrado})` },
            { key: 'perdido', label: `Perdidos (${counts.perdido})` },
          ] as const
        ).map((tab) => {
          const active = selectedType === tab.key;
          return (
            <Pressable
              key={tab.key}
              onPress={() => setSelectedType(tab.key)}
              accessibilityRole="button"
              style={[styles.segmentBtn, active && styles.segmentBtnActive]}
            >
              <Text style={[styles.segmentText, active && styles.segmentTextActive]}>
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* Filtros por categoria */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipsRow}
        style={styles.chipsScroll}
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

      {/* Resumo dos resultados */}
      <View style={styles.resultsMeta}>
        <Text style={styles.resultsCount}>
          {filteredItems.length}{' '}
          {filteredItems.length === 1 ? 'objeto encontrado' : 'objetos encontrados'}
        </Text>
        {(query.length > 0 || selectedCategory !== 'Todos' || selectedType !== 'todos') && (
          <Pressable onPress={handleResetFilters}>
            <Text style={styles.clearLink}>Limpar filtros</Text>
          </Pressable>
        )}
      </View>

      {/* Listagem / Grade responsiva */}
      {filteredItems.length === 0 ? (
        <View style={styles.emptyCard}>
          <Ionicons name="search-outline" size={38} color={colors.textMuted} />
          <Text style={styles.emptyTitle}>Nenhum objeto corresponde à busca</Text>
          <Text style={styles.emptySub}>
            Tente outro termo ou registre sua perda para ser avisado quando alguém encontrar.
          </Text>
          <View style={styles.emptyActions}>
            <Button title="Limpar filtros" variant="outline" compact onPress={handleResetFilters} />
            <Button
              title="Registrar perda"
              variant="primary"
              compact
              onPress={() =>
                onNavigate({ name: 'Register', params: { initialType: 'perdido' } })
              }
            />
          </View>
        </View>
      ) : (
        <View style={styles.grid}>
          {filteredItems.map((item) => (
            <View key={item.id} style={{ width: cardWidthPercent }}>
              <ItemCard item={item} onPress={handleOpenItem} />
            </View>
          ))}
        </View>
      )}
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
    paddingTop: 16,
  },
  contentDesktop: {
    paddingHorizontal: 32,
    paddingTop: 28,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
    marginBottom: 16,
  },
  title: {
    fontFamily: fonts.headingBold,
    fontSize: 24,
    color: colors.navy,
  },
  subtitle: {
    fontFamily: fonts.bodyRegular,
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 4,
  },
  searchBox: {
    marginBottom: 14,
  },
  segmentedRow: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceMuted,
    padding: 4,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 14,
    gap: 4,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentBtnActive: {
    backgroundColor: colors.navy,
  },
  segmentText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.textSecondary,
  },
  segmentTextActive: {
    fontFamily: fonts.bodyBold,
    color: colors.surface,
  },
  chipsScroll: {
    marginBottom: 16,
  },
  chipsRow: {
    gap: 8,
    paddingRight: 16,
  },
  resultsMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  resultsCount: {
    fontFamily: fonts.bodyBold,
    fontSize: 13,
    color: colors.textSecondary,
  },
  clearLink: {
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
  emptyCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 32,
    alignItems: 'center',
    gap: 8,
  },
  emptyTitle: {
    fontFamily: fonts.headingSemiBold,
    fontSize: 16,
    color: colors.navy,
    marginTop: 4,
  },
  emptySub: {
    fontFamily: fonts.bodyRegular,
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
    maxWidth: 360,
  },
  emptyActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
  },
});
