import React, { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '../components/Button';
import { ClaimModal } from '../components/ClaimModal';
import { StatusBadge, TypeBadge } from '../components/StatusBadge';
import { useItems } from '../context/ItemsContext';
import { breakpoints, colors, fonts, radii, shadows } from '../styles/theme';
import { RouteState } from '../types';

interface DetailsScreenProps {
  itemId?: string;
  onBack: () => void;
  onNavigate: (route: RouteState) => void;
}

export const DetailsScreen: React.FC<DetailsScreenProps> = ({
  itemId,
  onBack,
  onNavigate,
}) => {
  const { width } = useWindowDimensions();
  const isDesktop = width >= breakpoints.tablet;

  const { getItemById, submitClaim } = useItems();
  const [modalVisible, setModalVisible] = useState(false);

  const item = itemId ? getItemById(itemId) : undefined;

  if (!item) {
    return (
      <View style={styles.notFound}>
        <Ionicons name="alert-circle-outline" size={42} color={colors.textMuted} />
        <Text style={styles.notFoundTitle}>Objeto não encontrado</Text>
        <Button title="Voltar para a pesquisa" onPress={() => onNavigate({ name: 'Search' })} />
      </View>
    );
  }

  const isFound = item.type === 'encontrado';
  const isReturned = item.status === 'devolvido';

  const handleSubmitClaim = (data: {
    requesterName: string;
    requesterContact: string;
    proofDetail: string;
  }) => {
    submitClaim({
      item,
      ...data,
    });
    setModalVisible(false);
    onNavigate({ name: 'Requests' });
  };

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={[
        styles.content,
        isDesktop ? styles.contentDesktop : styles.contentMobile,
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* Cabeçalho com botão Voltar fiel ao Figma */}
      <View style={styles.topBar}>
        <Pressable
          onPress={onBack}
          accessibilityRole="button"
          accessibilityLabel="Voltar"
          style={styles.backBtn}
        >
          <Ionicons name="chevron-back" size={20} color={colors.navy} />
          <Text style={styles.backText}>Detalhe do item</Text>
        </Pressable>
      </View>

      <View style={[styles.mainCard, shadows.card, isDesktop && styles.mainCardDesktop]}>
        {/* Coluna da fotografia */}
        <View style={[styles.photoColumn, isDesktop && styles.photoColumnDesktop]}>
          <View style={[styles.imageFrame, isDesktop && styles.imageFrameDesktop]}>
            {item.image ? (
              <Image source={item.image} style={styles.image} resizeMode="cover" />
            ) : (
              <View style={styles.placeholder}>
                <Ionicons name="image-outline" size={42} color={colors.textMuted} />
                <Text style={styles.placeholderText}>Sem foto cadastrada</Text>
              </View>
            )}
          </View>
        </View>

        {/* Coluna de informações */}
        <View style={styles.infoColumn}>
          <View style={styles.badgesRow}>
            <TypeBadge type={item.type} />
            <StatusBadge status={item.status} />
            <Text style={styles.dateMeta}>Registrado em {item.date}</Text>
          </View>

          <Text style={styles.itemName}>{item.name}</Text>
          <Text style={styles.description}>{item.description}</Text>

          <View style={styles.metaList}>
            <View style={styles.metaRow}>
              <View style={styles.metaIcon}>
                <Ionicons name="pricetag-outline" size={18} color={colors.navy} />
              </View>
              <View style={styles.metaTextBox}>
                <Text style={styles.metaLabel}>Categoria</Text>
                <Text style={styles.metaValue}>{item.category}</Text>
              </View>
            </View>

            <View style={styles.metaRow}>
              <View style={styles.metaIcon}>
                <Ionicons name="location-outline" size={18} color={colors.navy} />
              </View>
              <View style={styles.metaTextBox}>
                <Text style={styles.metaLabel}>
                  {isFound ? 'Achado em' : 'Perdido em'}
                </Text>
                <Text style={styles.metaValue}>{item.location}</Text>
              </View>
            </View>

            <View style={styles.metaRow}>
              <View style={styles.metaIcon}>
                <Ionicons name="calendar-outline" size={18} color={colors.navy} />
              </View>
              <View style={styles.metaTextBox}>
                <Text style={styles.metaLabel}>Data do registro</Text>
                <Text style={styles.metaValue}>{item.date}</Text>
              </View>
            </View>

            <View style={styles.metaRow}>
              <View style={styles.metaIcon}>
                <Ionicons
                  name={isFound ? 'business-outline' : 'person-outline'}
                  size={18}
                  color={colors.navy}
                />
              </View>
              <View style={styles.metaTextBox}>
                <Text style={styles.metaLabel}>
                  {isFound ? 'Onde retirar' : 'Contato / Aviso'}
                </Text>
                <Text style={styles.metaValue}>
                  {isFound
                    ? item.pickupLocation || 'Secretaria Acadêmica — Balcão de Achados'
                    : item.contactHint || 'Comunidade acadêmica Unex'}
                </Text>
              </View>
            </View>
          </View>

          {/* Aviso de verificação de segurança (fiel ao Figma) */}
          <View style={styles.securityNote}>
            <Ionicons name="shield-checkmark-outline" size={18} color={colors.navy} />
            <Text style={styles.securityNoteText}>
              {isFound
                ? 'Para retirar, você informa um detalhe sobre o objeto que ajuda o balcão a confirmar a posse com segurança.'
                : 'Se você encontrou este objeto, use o botão abaixo para avisar o dono ou entregue na Secretaria Acadêmica.'}
            </Text>
          </View>

          {/* Ação principal */}
          {isReturned ? (
            <View style={styles.returnedBanner}>
              <Ionicons name="checkmark-circle" size={20} color={colors.badgeEncontradoText} />
              <Text style={styles.returnedText}>
                Este objeto já foi devolvido ao dono.
              </Text>
            </View>
          ) : (
            <Button
              title={
                isFound
                  ? 'É meu — Demonstrar interesse'
                  : 'Encontrei este objeto — Entrar em contato'
              }
              variant={isFound ? 'lime' : 'primary'}
              icon={isFound ? 'hand-left-outline' : 'chatbubble-ellipses-outline'}
              fullWidth
              onPress={() => setModalVisible(true)}
            />
          )}
        </View>
      </View>

      <ClaimModal
        visible={modalVisible}
        item={item}
        onClose={() => setModalVisible(false)}
        onSubmit={handleSubmitClaim}
      />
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
    paddingTop: 12,
  },
  contentDesktop: {
    paddingHorizontal: 32,
    paddingTop: 24,
  },
  topBar: {
    marginBottom: 16,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    paddingVertical: 6,
  },
  backText: {
    fontFamily: fonts.headingSemiBold,
    fontSize: 16,
    color: colors.navy,
  },
  mainCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 18,
    gap: 20,
  },
  mainCardDesktop: {
    flexDirection: 'row',
    padding: 28,
    gap: 28,
    alignItems: 'flex-start',
  },
  photoColumn: {
    width: '100%',
  },
  photoColumnDesktop: {
    flex: 1,
  },
  imageFrame: {
    width: '100%',
    height: 240,
    borderRadius: radii.lg,
    overflow: 'hidden',
    backgroundColor: colors.imagePlaceholder,
  },
  imageFrameDesktop: {
    height: 360,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  placeholderText: {
    fontFamily: fonts.bodyRegular,
    fontSize: 13,
    color: colors.textMuted,
  },
  infoColumn: {
    flex: 1.15,
    gap: 14,
  },
  badgesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  dateMeta: {
    fontFamily: fonts.bodyRegular,
    fontSize: 12,
    color: colors.textMuted,
  },
  itemName: {
    fontFamily: fonts.headingBold,
    fontSize: 24,
    lineHeight: 30,
    color: colors.navy,
  },
  description: {
    fontFamily: fonts.bodyRegular,
    fontSize: 15,
    lineHeight: 22,
    color: colors.textSecondary,
  },
  metaList: {
    gap: 12,
    paddingVertical: 6,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  metaIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metaTextBox: {
    flex: 1,
  },
  metaLabel: {
    fontFamily: fonts.bodyRegular,
    fontSize: 12,
    color: colors.textMuted,
  },
  metaValue: {
    fontFamily: fonts.bodyBold,
    fontSize: 14,
    color: colors.navy,
    marginTop: 1,
  },
  securityNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: colors.surfaceMuted,
    padding: 14,
    borderRadius: radii.md,
  },
  securityNoteText: {
    flex: 1,
    fontFamily: fonts.bodyRegular,
    fontSize: 13,
    lineHeight: 18,
    color: colors.textSecondary,
  },
  returnedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.limeSoft,
    padding: 14,
    borderRadius: radii.md,
  },
  returnedText: {
    fontFamily: fonts.bodyBold,
    fontSize: 14,
    color: colors.badgeEncontradoText,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
    gap: 12,
  },
  notFoundTitle: {
    fontFamily: fonts.headingSemiBold,
    fontSize: 18,
    color: colors.navy,
  },
});
