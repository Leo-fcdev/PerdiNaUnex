import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, radii, shadows } from '../styles/theme';
import { Item } from '../types';
import { Button } from './Button';
import { InputField } from './InputField';

interface ClaimModalProps {
  visible: boolean;
  item: Item;
  onClose: () => void;
  onSubmit: (data: {
    requesterName: string;
    requesterContact: string;
    proofDetail: string;
  }) => void;
}

export const ClaimModal: React.FC<ClaimModalProps> = ({
  visible,
  item,
  onClose,
  onSubmit,
}) => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [proof, setProof] = useState('');
  const [errors, setErrors] = useState<{ name?: string; contact?: string; proof?: string }>({});

  const isFound = item.type === 'encontrado';

  const handleConfirm = () => {
    const nextErrors: { name?: string; contact?: string; proof?: string } = {};
    if (name.trim().length < 3) {
      nextErrors.name = 'Informe seu nome completo.';
    }
    if (contact.trim().length < 5) {
      nextErrors.contact = 'Informe seu e-mail institucional ou WhatsApp.';
    }
    if (proof.trim().length < 5) {
      nextErrors.proof = isFound
        ? 'Descreva um detalhe que ajude a comprovar que o objeto é seu.'
        : 'Informe onde o objeto está ou como combinar a entrega.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onSubmit({
      requesterName: name,
      requesterContact: contact,
      proofDetail: proof,
    });
    setName('');
    setContact('');
    setProof('');
    setErrors({});
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.backdrop}
      >
        <View style={[styles.dialog, shadows.floating]}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>
              {isFound ? 'Confirmar que é seu' : 'Entrar em contato'}
            </Text>
            <Pressable onPress={onClose} hitSlop={8} accessibilityLabel="Fechar janela">
              <Ionicons name="close" size={22} color={colors.navy} />
            </Pressable>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Resumo do objeto */}
            <View style={styles.itemSummary}>
              <View style={styles.itemIconBox}>
                <Ionicons name="cube-outline" size={20} color={colors.navy} />
              </View>
              <View style={styles.itemSummaryText}>
                <Text style={styles.itemSummaryTitle}>{item.name}</Text>
                <Text style={styles.itemSummarySub}>{item.location}</Text>
              </View>
            </View>

            {/* Barra de etapas (Figma: 1. Responder / 2. Balcão confere / 3. Retirar) */}
            {isFound && (
              <View style={styles.stepsRow}>
                <View style={styles.step}>
                  <View style={[styles.stepBar, styles.stepBarActive]} />
                  <Text style={[styles.stepLabel, styles.stepLabelActive]}>1. Responder</Text>
                </View>
                <View style={styles.step}>
                  <View style={styles.stepBar} />
                  <Text style={styles.stepLabel}>2. Balcão confere</Text>
                </View>
                <View style={styles.step}>
                  <View style={styles.stepBar} />
                  <Text style={styles.stepLabel}>3. Retirar</Text>
                </View>
              </View>
            )}

            {isFound && item.securityQuestion && (
              <View style={styles.questionBox}>
                <Text style={styles.questionHint}>Pergunta de verificação</Text>
                <Text style={styles.questionText}>{item.securityQuestion}</Text>
              </View>
            )}

            <InputField
              label="Seu nome"
              required
              placeholder="Ex.: Ana Clara Souza"
              value={name}
              onChangeText={(v) => {
                setName(v);
                if (errors.name) setErrors((e) => ({ ...e, name: undefined }));
              }}
              error={errors.name}
            />

            <InputField
              label="E-mail institucional ou telefone"
              required
              placeholder="Ex.: ana.souza@unex.edu.br"
              value={contact}
              onChangeText={(v) => {
                setContact(v);
                if (errors.contact) setErrors((e) => ({ ...e, contact: undefined }));
              }}
              error={errors.contact}
            />

            <InputField
              label={isFound ? 'Sua resposta / detalhe que comprove' : 'Mensagem para o dono'}
              required
              multiline
              placeholder={
                isFound
                  ? 'Ex.: Possui um adesivo da Unex na parte interna ou uma marca específica.'
                  : 'Ex.: Encontrei seu objeto na sala 204 e deixei no balcão da secretaria.'
              }
              value={proof}
              onChangeText={(v) => {
                setProof(v);
                if (errors.proof) setErrors((e) => ({ ...e, proof: undefined }));
              }}
              error={errors.proof}
            />

            <View style={styles.infoNote}>
              <Ionicons name="shield-checkmark-outline" size={18} color={colors.navy} />
              <Text style={styles.infoNoteText}>
                {isFound
                  ? 'Se a resposta estiver certa, retire na Secretaria Acadêmica levando um documento com foto.'
                  : 'Sua mensagem ficará registrada em Minhas Solicitações para agilizar a devolução.'}
              </Text>
            </View>

            <View style={styles.actions}>
              <Button title="Cancelar" variant="outline" onPress={onClose} style={styles.actionBtn} />
              <Button
                title={isFound ? 'Enviar resposta' : 'Enviar contato'}
                variant="primary"
                onPress={handleConfirm}
                style={styles.actionBtn}
              />
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(20, 19, 60, 0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  dialog: {
    width: '100%',
    maxWidth: 500,
    maxHeight: '90%',
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  headerTitle: {
    fontFamily: fonts.headingBold,
    fontSize: 18,
    color: colors.navy,
  },
  itemSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceMuted,
    marginBottom: 16,
  },
  itemIconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemSummaryText: {
    flex: 1,
  },
  itemSummaryTitle: {
    fontFamily: fonts.headingSemiBold,
    fontSize: 14,
    color: colors.navy,
  },
  itemSummarySub: {
    fontFamily: fonts.bodyRegular,
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  stepsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  step: {
    flex: 1,
  },
  stepBar: {
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border,
    marginBottom: 5,
  },
  stepBarActive: {
    backgroundColor: colors.lime,
  },
  stepLabel: {
    fontFamily: fonts.bodyRegular,
    fontSize: 11,
    color: colors.textMuted,
  },
  stepLabelActive: {
    fontFamily: fonts.bodyBold,
    color: colors.navy,
  },
  questionBox: {
    backgroundColor: colors.limeSoft,
    borderRadius: radii.md,
    padding: 12,
    marginBottom: 16,
  },
  questionHint: {
    fontFamily: fonts.bodyBold,
    fontSize: 11,
    color: colors.badgeEncontradoText,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  questionText: {
    fontFamily: fonts.headingSemiBold,
    fontSize: 15,
    color: colors.navy,
  },
  infoNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: colors.surfaceMuted,
    padding: 12,
    borderRadius: radii.md,
    marginBottom: 18,
  },
  infoNoteText: {
    flex: 1,
    fontFamily: fonts.bodyRegular,
    fontSize: 12,
    lineHeight: 17,
    color: colors.textSecondary,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
  },
  actionBtn: {
    flex: 1,
  },
});
