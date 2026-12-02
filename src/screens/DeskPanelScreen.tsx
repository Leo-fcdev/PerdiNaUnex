import React, { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { Button } from '../components/Button';
import { CategoryChip } from '../components/CategoryChip';
import { SearchBar } from '../components/SearchBar';
import { StatusBadge, TypeBadge } from '../components/StatusBadge';
import { useItems } from '../context/ItemsContext';
import { breakpoints, colors, fonts, radii, shadows } from '../styles/theme';
import { ItemStatus, RouteState } from '../types';

interface DeskPanelScreenProps {
  onNavigate: (route: RouteState) => void;
}

export const DeskPanelScreen: React.FC<DeskPanelScreenProps> = ({ onNavigate }) => {
  const { width } = useWindowDimensions();
  const isDesktop = width >= breakpoints.tablet;

  const { items, claims, updateClaimStatus } = useItems();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'todos' | ItemStatus>('todos');

  const pendingClaims = useMemo(
    () => claims.filter((c) => c.status === 'em_verificacao'),
    [claims]
  );

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((it) => {
      const matchStatus = statusFilter === 'todos' || it.status === statusFilter;
      const matchQuery =
        q.length === 0 ||
        it.name.toLowerCase().includes(q) ||
        it.location.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [items, query, statusFilter]);

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={[
        styles.content,
        isDesktop ? styles.contentDesktop : styles.contentMobile,
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* Cabeçalho fiel ao Painel do Balcão do Figma */}
      <View style={styles.headerRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Itens no balcão</Text>
          <Text style={styles.subtitle}>
            Confira pedidos de retirada e mantenha o cadastro da Secretaria Acadêmica em dia.
          </Text>
        </View>
        <Button
          title="Cadastrar item"
          variant="lime"
          icon="add"
          onPress={() => onNavigate({ name: 'Register', params: { initialType: 'encontrado' } })}
        />
      </View>

      {/* Pedidos de retirada para conferir */}
      <Text style={styles.sectionTitle}>
        Pedidos de retirada para conferir ({pendingClaims.length})
      </Text>

      {pendingClaims.length === 0 ? (
        <View style={styles.emptyPending}>
          <Text style={styles.emptyPendingText}>
            Nenhum pedido pendente de verificação no momento.
          </Text>
        </View>
      ) : (
        <View style={[styles.pendingGrid, isDesktop && styles.pendingGridDesktop]}>
          {pendingClaims.map((claim) => (
            <View
              key={claim.id}
              style={[
                styles.pendingCard,
                shadows.card,
                isDesktop && { width: '48.8%' },
              ]}
            >
              <View style={styles.pendingHeader}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.pendingItemName}>{claim.itemName}</Text>
                  <Text style={styles.pendingRequester}>
                    Pedido de {claim.requesterName} · {claim.requesterContact}
                  </Text>
                </View>
                <StatusBadge status="em_verificacao" />
              </View>

              <View style={styles.answerBox}>
                <Text style={styles.answerLabel}>Resposta do aluno</Text>
                <Text style={styles.answerValue}>{claim.proofDetail}</Text>
              </View>

              <View style={styles.pendingActions}>
                <Button
                  title="Confirmar dono"
                  variant="primary"
                  compact
                  onPress={() => updateClaimStatus(claim.id, 'confirmado')}
                  style={{ flex: 1 }}
                />
                <Button
                  title="Recusar"
                  variant="outline"
                  compact
                  onPress={() => updateClaimStatus(claim.id, 'recusado')}
                  style={{ flex: 1 }}
                />
              </View>
            </View>
          ))}
        </View>
      )}

      {/* Filtros da tabela */}
      <View style={[styles.filterBar, isDesktop && styles.filterBarDesktop]}>
        <View style={{ flex: 1, minWidth: 220 }}>
          <SearchBar
            value={query}
            onChangeText={setQuery}
            placeholder="Buscar por objeto ou local..."
          />
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterChips}
        >
          {(
            [
              { key: 'todos', label: 'Todos' },
              { key: 'no_balcao', label: 'No balcão' },
              { key: 'em_verificacao', label: 'Em verificação' },
              { key: 'devolvido', label: 'Devolvido' },
            ] as const
          ).map((f) => (
            <CategoryChip
              key={f.key}
              label={f.label}
              selected={statusFilter === f.key}
              onPress={() => setStatusFilter(f.key)}
            />
          ))}
        </ScrollView>
      </View>

      {/* Tabela de itens */}
      <View style={[styles.tableCard, shadows.card]}>
        {isDesktop && (
          <View style={styles.tableHead}>
            <Text style={[styles.th, { flex: 2 }]}>Objeto</Text>
            <Text style={[styles.th, { flex: 1.6 }]}>Local</Text>
            <Text style={[styles.th, { flex: 0.9 }]}>Data</Text>
            <Text style={[styles.th, { flex: 1.2 }]}>Status</Text>
            <Text style={[styles.th, { width: 90, textAlign: 'right' }]}>Ação</Text>
          </View>
        )}

        {filteredItems.map((item) => (
          <View
            key={item.id}
            style={[styles.tableRow, !isDesktop && styles.tableRowMobile]}
          >
            <View style={{ flex: 2, gap: 4 }}>
              <Text style={styles.rowTitle}>{item.name}</Text>
              <TypeBadge type={item.type} />
            </View>

            <Text style={[styles.rowText, { flex: 1.6 }]}>{item.location}</Text>
            <Text style={[styles.rowMuted, { flex: 0.9 }]}>{item.date}</Text>
            <View style={{ flex: 1.2 }}>
              <StatusBadge status={item.status} />
            </View>

            <Pressable
              onPress={() => onNavigate({ name: 'Details', params: { itemId: item.id } })}
              style={{ width: isDesktop ? 90 : undefined, alignItems: isDesktop ? 'flex-end' : 'flex-start' }}
            >
              <Text style={styles.rowAction}>Ver registro</Text>
            </Pressable>
          </View>
        ))}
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
    paddingBottom: 36,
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
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 22,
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
  sectionTitle: {
    fontFamily: fonts.headingSemiBold,
    fontSize: 16,
    color: colors.navy,
    marginBottom: 12,
  },
  emptyPending: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 18,
    marginBottom: 20,
  },
  emptyPendingText: {
    fontFamily: fonts.bodyRegular,
    fontSize: 13,
    color: colors.textSecondary,
  },
  pendingGrid: {
    gap: 14,
    marginBottom: 22,
  },
  pendingGridDesktop: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  pendingCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 12,
  },
  pendingHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  pendingItemName: {
    fontFamily: fonts.headingSemiBold,
    fontSize: 16,
    color: colors.navy,
  },
  pendingRequester: {
    fontFamily: fonts.bodyRegular,
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  answerBox: {
    backgroundColor: colors.surfaceMuted,
    borderRadius: radii.sm,
    padding: 12,
  },
  answerLabel: {
    fontFamily: fonts.bodyRegular,
    fontSize: 11,
    color: colors.textMuted,
    marginBottom: 3,
  },
  answerValue: {
    fontFamily: fonts.bodyBold,
    fontSize: 13,
    color: colors.navy,
  },
  pendingActions: {
    flexDirection: 'row',
    gap: 10,
  },
  filterBar: {
    gap: 12,
    marginBottom: 16,
  },
  filterBarDesktop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  filterChips: {
    gap: 8,
    alignItems: 'center',
  },
  tableCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  tableHead: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 12,
    backgroundColor: colors.surfaceMuted,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  th: {
    fontFamily: fonts.bodyBold,
    fontSize: 12,
    color: colors.textSecondary,
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.surfaceMuted,
    gap: 12,
  },
  tableRowMobile: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: 8,
  },
  rowTitle: {
    fontFamily: fonts.headingSemiBold,
    fontSize: 14,
    color: colors.navy,
  },
  rowText: {
    fontFamily: fonts.bodyRegular,
    fontSize: 13,
    color: colors.textSecondary,
  },
  rowMuted: {
    fontFamily: fonts.bodyRegular,
    fontSize: 12,
    color: colors.textMuted,
  },
  rowAction: {
    fontFamily: fonts.bodyBold,
    fontSize: 13,
    color: colors.navy,
    textDecorationLine: 'underline',
  },
});
