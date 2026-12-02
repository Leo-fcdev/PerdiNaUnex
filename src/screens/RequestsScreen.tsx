import React from 'react';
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
import { StatusBadge, TypeBadge } from '../components/StatusBadge';
import { useItems } from '../context/ItemsContext';
import { breakpoints, colors, fonts, radii, shadows } from '../styles/theme';
import { RouteState } from '../types';

interface RequestsScreenProps {
  onNavigate: (route: RouteState) => void;
}

export const RequestsScreen: React.FC<RequestsScreenProps> = ({ onNavigate }) => {
  const { width } = useWindowDimensions();
  const isDesktop = width >= breakpoints.tablet;
  const { claims, items } = useItems();

  const userRegisteredItems = items.filter((item) => item.registeredByUser);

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
          <Text style={styles.title}>Minhas solicitações</Text>
          <Text style={styles.subtitle}>
            Acompanhe suas reivindicações, contatos enviados e objetos cadastrados nesta sessão.
          </Text>
        </View>
        {!isDesktop && (
          <Button
            title="Balcão"
            variant="outline"
            icon="grid-outline"
            compact
            onPress={() => onNavigate({ name: 'DeskPanel' })}
          />
        )}
      </View>

      {/* Reivindicações e contatos */}
      <Text style={styles.sectionHeading}>Reivindicações e contatos ({claims.length})</Text>
      {claims.length === 0 ? (
        <View style={styles.emptyCard}>
          <Ionicons name="document-text-outline" size={32} color={colors.textMuted} />
          <Text style={styles.emptyTitle}>Nenhuma solicitação enviada ainda</Text>
          <Text style={styles.emptySub}>
            Ao demonstrar interesse por um objeto na tela de detalhes, ele aparecerá aqui.
          </Text>
          <Button
            title="Pesquisar objetos"
            variant="primary"
            compact
            onPress={() => onNavigate({ name: 'Search' })}
          />
        </View>
      ) : (
        <View style={styles.list}>
          {claims.map((claim) => {
            const step =
              claim.status === 'confirmado' ? 3 : claim.status === 'em_verificacao' ? 2 : 1;
            return (
              <Pressable
                key={claim.id}
                onPress={() => onNavigate({ name: 'Details', params: { itemId: claim.itemId } })}
                style={({ pressed }) => [
                  styles.claimCard,
                  shadows.card,
                  pressed && { opacity: 0.92 },
                ]}
              >
                <View style={styles.claimTop}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.claimTitle}>{claim.itemName}</Text>
                    <Text style={styles.claimSub}>
                      {claim.itemLocation} · {claim.createdAtLabel}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.statusPill,
                      claim.status === 'confirmado' && styles.statusPillConfirmed,
                      claim.status === 'recusado' && styles.statusPillDeclined,
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusPillText,
                        claim.status === 'confirmado' && { color: colors.navy },
                        claim.status === 'recusado' && { color: colors.danger },
                      ]}
                    >
                      {claim.status === 'confirmado'
                        ? 'Liberado para retirada'
                        : claim.status === 'recusado'
                        ? 'Recusado'
                        : 'Em verificação'}
                    </Text>
                  </View>
                </View>

                <Text style={styles.proofText} numberOfLines={2}>
                  Detalhes enviados: "{claim.proofDetail}"
                </Text>

                {/* Barra de progresso de 3 etapas fiel ao Figma */}
                <View style={styles.progressRow}>
                  {['Resposta enviada', 'Balcão confere', 'Retirar'].map((label, idx) => {
                    const active = idx + 1 <= step && claim.status !== 'recusado';
                    return (
                      <View key={label} style={styles.progressStep}>
                        <View
                          style={[
                            styles.progressBar,
                            active && styles.progressBarActive,
                          ]}
                        />
                        <Text
                          style={[
                            styles.progressLabel,
                            active && styles.progressLabelActive,
                          ]}
                        >
                          {label}
                        </Text>
                      </View>
                    );
                  })}
                </View>
              </Pressable>
            );
          })}
        </View>
      )}

      {/* Objetos cadastrados pelo usuário */}
      <Text style={[styles.sectionHeading, { marginTop: 24 }]}>
        Objetos cadastrados por você ({userRegisteredItems.length})
      </Text>
      {userRegisteredItems.length === 0 ? (
        <View style={styles.emptyCard}>
          <Ionicons name="add-circle-outline" size={32} color={colors.textMuted} />
          <Text style={styles.emptyTitle}>Você ainda não cadastrou nenhum objeto</Text>
          <Text style={styles.emptySub}>
            Registre um objeto perdido ou encontrado para acompanhar por aqui.
          </Text>
          <Button
            title="Cadastrar objeto"
            variant="lime"
            compact
            onPress={() => onNavigate({ name: 'Register' })}
          />
        </View>
      ) : (
        <View style={styles.list}>
          {userRegisteredItems.map((item) => (
            <Pressable
              key={item.id}
              onPress={() => onNavigate({ name: 'Details', params: { itemId: item.id } })}
              style={({ pressed }) => [
                styles.registeredRow,
                shadows.card,
                pressed && { opacity: 0.92 },
              ]}
            >
              <View style={{ flex: 1, gap: 4 }}>
                <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}>
                  <TypeBadge type={item.type} />
                  <StatusBadge status={item.status} />
                </View>
                <Text style={styles.claimTitle}>{item.name}</Text>
                <Text style={styles.claimSub}>
                  {item.category} · {item.location} · {item.date}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.navy} />
            </Pressable>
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
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 20,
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
  sectionHeading: {
    fontFamily: fonts.headingSemiBold,
    fontSize: 16,
    color: colors.navy,
    marginBottom: 12,
  },
  list: {
    gap: 12,
  },
  claimCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 12,
  },
  claimTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
  },
  claimTitle: {
    fontFamily: fonts.headingSemiBold,
    fontSize: 16,
    color: colors.navy,
  },
  claimSub: {
    fontFamily: fonts.bodyRegular,
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    backgroundColor: colors.surface,
  },
  statusPillConfirmed: {
    backgroundColor: colors.lime,
    borderColor: colors.limeDark,
  },
  statusPillDeclined: {
    backgroundColor: colors.dangerSoft,
    borderColor: colors.danger,
  },
  statusPillText: {
    fontFamily: fonts.bodyBold,
    fontSize: 11,
    color: colors.navy,
  },
  proofText: {
    fontFamily: fonts.bodyRegular,
    fontSize: 13,
    color: colors.textSecondary,
    backgroundColor: colors.surfaceMuted,
    padding: 10,
    borderRadius: radii.sm,
  },
  progressRow: {
    flexDirection: 'row',
    gap: 8,
  },
  progressStep: {
    flex: 1,
  },
  progressBar: {
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border,
    marginBottom: 5,
  },
  progressBarActive: {
    backgroundColor: colors.lime,
  },
  progressLabel: {
    fontFamily: fonts.bodyRegular,
    fontSize: 11,
    color: colors.textMuted,
  },
  progressLabelActive: {
    fontFamily: fonts.bodyBold,
    color: colors.navy,
  },
  registeredRow: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  emptyCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 28,
    alignItems: 'center',
    gap: 8,
  },
  emptyTitle: {
    fontFamily: fonts.headingSemiBold,
    fontSize: 15,
    color: colors.navy,
  },
  emptySub: {
    fontFamily: fonts.bodyRegular,
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
    maxWidth: 340,
    marginBottom: 6,
  },
});
