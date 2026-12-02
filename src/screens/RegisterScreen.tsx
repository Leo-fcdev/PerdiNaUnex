import React, { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '../components/Button';
import { CategoryChip } from '../components/CategoryChip';
import { InputField } from '../components/InputField';
import { useItems } from '../context/ItemsContext';
import { CAMPUS_LOCATIONS, CATEGORIES } from '../data/mockItems';
import { breakpoints, colors, fonts, radii, shadows } from '../styles/theme';
import { Category, ItemType, RouteState } from '../types';

interface RegisterScreenProps {
  initialType?: ItemType;
  onNavigate: (route: RouteState) => void;
}

function getTodayFormatted(): string {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

export const RegisterScreen: React.FC<RegisterScreenProps> = ({
  initialType = 'encontrado',
  onNavigate,
}) => {
  const { width } = useWindowDimensions();
  const isDesktop = width >= breakpoints.tablet;

  const { addItem, showToast } = useItems();

  const [type, setType] = useState<ItemType>(initialType);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<Category>('Eletrônicos');
  const [location, setLocation] = useState('');
  const [date, setDate] = useState(getTodayFormatted());
  const [imageUri, setImageUri] = useState<string | undefined>(undefined);
  const [securityQuestion, setSecurityQuestion] = useState('');

  const [errors, setErrors] = useState<{
    name?: string;
    description?: string;
    location?: string;
    date?: string;
  }>({});

  useEffect(() => {
    setType(initialType);
  }, [initialType]);

  const handlePickFromGallery = async () => {
    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        Alert.alert(
          'Permissão necessária',
          'Permita o acesso à galeria para selecionar uma foto do objeto.'
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.75,
      });

      if (!result.canceled && result.assets[0]?.uri) {
        setImageUri(result.assets[0].uri);
      }
    } catch {
      showToast('Não foi possível abrir a galeria neste dispositivo.', 'info');
    }
  };

  const handleTakePhoto = async () => {
    try {
      const permission = await ImagePicker.requestCameraPermissionsAsync();
      if (!permission.granted) {
        Alert.alert(
          'Permissão da câmera',
          'Ative a permissão de câmera para fotografar o objeto diretamente pelo aplicativo.'
        );
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.75,
      });

      if (!result.canceled && result.assets[0]?.uri) {
        setImageUri(result.assets[0].uri);
      }
    } catch {
      if (Platform.OS === 'web') {
        handlePickFromGallery();
      } else {
        showToast('Câmera indisponível neste dispositivo. Use a galeria.', 'info');
      }
    }
  };

  const validate = () => {
    const next: typeof errors = {};

    if (name.trim().length < 3) {
      next.name = 'Informe o nome do objeto (mínimo 3 caracteres).';
    }
    if (description.trim().length < 8) {
      next.description = 'Adicione uma breve descrição (cor, marca ou detalhes).';
    }
    if (location.trim().length < 3) {
      next.location = 'Informe o local onde o objeto foi perdido ou encontrado.';
    }
    const dateRegex = /^\d{2}\/\d{2}\/\d{4}$/;
    if (!dateRegex.test(date.trim())) {
      next.date = 'Use o formato DD/MM/AAAA (ex.: 02/12/2026).';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    const created = addItem({
      name,
      description,
      category,
      location,
      date,
      type,
      imageUri,
      securityQuestion: type === 'encontrado' ? securityQuestion : undefined,
    });

    // Limpa campos e abre diretamente os detalhes do objeto recém-criado
    setName('');
    setDescription('');
    setLocation('');
    setDate(getTodayFormatted());
    setImageUri(undefined);
    setSecurityQuestion('');
    setErrors({});

    onNavigate({ name: 'Details', params: { itemId: created.id } });
  };

  const isFound = type === 'encontrado';

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={[
        styles.content,
        isDesktop ? styles.contentDesktop : styles.contentMobile,
      ]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.formContainer}>
        <Text style={styles.title}>
          {isFound ? 'Cadastrar objeto encontrado' : 'Registrar objeto perdido'}
        </Text>
        <Text style={styles.subtitle}>
          {isFound
            ? 'Ajude alguém da Unex a recuperar um pertence perdido no campus.'
            : 'Conte o que você perdeu para que a comunidade possa avisar você.'}
        </Text>

        {/* Seletor de tipo: Encontrado ou Perdido */}
        <View style={styles.typeToggleRow}>
          <Pressable
            onPress={() => setType('encontrado')}
            accessibilityRole="button"
            style={[
              styles.typeCard,
              isFound && styles.typeCardFoundActive,
            ]}
          >
            <Ionicons
              name="checkmark-circle-outline"
              size={20}
              color={isFound ? colors.navy : colors.textSecondary}
            />
            <View>
              <Text style={[styles.typeCardTitle, isFound && styles.typeCardTitleActive]}>
                Encontrado
              </Text>
              <Text style={styles.typeCardSub}>Achei algo no campus</Text>
            </View>
          </Pressable>

          <Pressable
            onPress={() => setType('perdido')}
            accessibilityRole="button"
            style={[
              styles.typeCard,
              !isFound && styles.typeCardLostActive,
            ]}
          >
            <Ionicons
              name="help-circle-outline"
              size={20}
              color={!isFound ? colors.surface : colors.textSecondary}
            />
            <View>
              <Text
                style={[
                  styles.typeCardTitle,
                  !isFound && { color: colors.surface },
                ]}
              >
                Perdido
              </Text>
              <Text
                style={[
                  styles.typeCardSub,
                  !isFound && { color: 'rgba(255,255,255,0.75)' },
                ]}
              >
                Perdi um pertence
              </Text>
            </View>
          </Pressable>
        </View>

        <View style={[styles.card, shadows.card]}>
          {/* Upload de foto com câmera e galeria (fiel ao Figma) */}
          <Text style={styles.fieldLabel}>Foto do objeto</Text>
          {imageUri ? (
            <View style={styles.previewWrapper}>
              <Image source={{ uri: imageUri }} style={styles.previewImage} resizeMode="cover" />
              <View style={styles.previewActions}>
                <Button
                  title="Trocar foto"
                  variant="outline"
                  icon="images-outline"
                  compact
                  onPress={handlePickFromGallery}
                />
                <Button
                  title="Remover"
                  variant="outline"
                  icon="trash-outline"
                  compact
                  onPress={() => setImageUri(undefined)}
                />
              </View>
            </View>
          ) : (
            <View style={styles.uploadDropzone}>
              <View style={styles.cameraCircle}>
                <Ionicons name="camera-outline" size={24} color={colors.navy} />
              </View>
              <Text style={styles.uploadTitle}>Adicionar foto do objeto</Text>
              <Text style={styles.uploadHint}>
                Tire uma foto com a câmera do aparelho ou escolha da galeria.
              </Text>
              <View style={styles.uploadButtons}>
                <Button
                  title="Usar câmera"
                  variant="lime"
                  icon="camera"
                  compact
                  onPress={handleTakePhoto}
                />
                <Button
                  title="Galeria"
                  variant="outline"
                  icon="images-outline"
                  compact
                  onPress={handlePickFromGallery}
                />
              </View>
            </View>
          )}

          {/* Campos principais */}
          <InputField
            label={isFound ? 'O que você achou?' : 'O que você perdeu?'}
            required
            placeholder="Ex.: Garrafa térmica azul, Mochila preta..."
            value={name}
            onChangeText={(v) => {
              setName(v);
              if (errors.name) setErrors((e) => ({ ...e, name: undefined }));
            }}
            error={errors.name}
          />

          <InputField
            label="Descrição"
            required
            multiline
            placeholder="Descreva cor, marca, adesivos ou detalhes que ajudem a identificar o objeto."
            value={description}
            onChangeText={(v) => {
              setDescription(v);
              if (errors.description) setErrors((e) => ({ ...e, description: undefined }));
            }}
            error={errors.description}
          />

          {/* Categoria */}
          <View style={styles.categorySection}>
            <Text style={styles.fieldLabel}>Categoria *</Text>
            <View style={styles.categoryWrap}>
              {CATEGORIES.map((cat) => (
                <CategoryChip
                  key={cat}
                  label={cat}
                  selected={category === cat}
                  onPress={() => setCategory(cat)}
                />
              ))}
            </View>
          </View>

          {/* Local com sugestões rápidas do campus */}
          <InputField
            label={isFound ? 'Onde você achou?' : 'Onde acha que perdeu?'}
            required
            placeholder="Ex.: Biblioteca — 2º andar, Cantina Central..."
            value={location}
            onChangeText={(v) => {
              setLocation(v);
              if (errors.location) setErrors((e) => ({ ...e, location: undefined }));
            }}
            error={errors.location}
          />

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.locationSuggestions}
            style={{ marginTop: -8, marginBottom: 16 }}
          >
            {CAMPUS_LOCATIONS.map((loc) => (
              <Pressable
                key={loc}
                onPress={() => {
                  setLocation(loc);
                  if (errors.location) setErrors((e) => ({ ...e, location: undefined }));
                }}
                style={styles.locPill}
              >
                <Ionicons name="location-outline" size={13} color={colors.textSecondary} />
                <Text style={styles.locPillText}>{loc}</Text>
              </Pressable>
            ))}
          </ScrollView>

          <InputField
            label="Data"
            required
            placeholder="DD/MM/AAAA"
            value={date}
            onChangeText={(v) => {
              setDate(v);
              if (errors.date) setErrors((e) => ({ ...e, date: undefined }));
            }}
            error={errors.date}
          />

          {/* Pergunta de verificação opcional (Figma: Cadastrar achado) */}
          {isFound && (
            <View style={styles.securityBox}>
              <View style={styles.securityHeader}>
                <Ionicons name="shield-checkmark-outline" size={18} color={colors.navy} />
                <Text style={styles.securityTitle}>Pergunta para o dono (opcional)</Text>
              </View>
              <InputField
                label="Detalhe para confirmação na retirada"
                placeholder="Ex.: O que está escrito no estojo ou na etiqueta?"
                helperText="Ajuda a confirmar o verdadeiro dono no balcão da Secretaria Acadêmica."
                value={securityQuestion}
                onChangeText={setSecurityQuestion}
              />
            </View>
          )}

          <Button
            title={isFound ? 'Publicar achado' : 'Registrar perda'}
            variant={isFound ? 'lime' : 'primary'}
            icon={isFound ? 'checkmark-circle-outline' : 'megaphone-outline'}
            fullWidth
            onPress={handleSubmit}
            style={{ marginTop: 8 }}
          />
        </View>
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
  formContainer: {
    width: '100%',
    maxWidth: 740,
    alignSelf: 'center',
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
    marginBottom: 18,
  },
  typeToggleRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 18,
  },
  typeCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 14,
    borderRadius: radii.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  typeCardFoundActive: {
    backgroundColor: colors.lime,
    borderColor: colors.limeDark,
  },
  typeCardLostActive: {
    backgroundColor: colors.navy,
    borderColor: colors.navy,
  },
  typeCardTitle: {
    fontFamily: fonts.headingSemiBold,
    fontSize: 15,
    color: colors.navy,
  },
  typeCardTitleActive: {
    color: colors.navy,
  },
  typeCardSub: {
    fontFamily: fonts.bodyRegular,
    fontSize: 12,
    color: colors.textSecondary,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 20,
  },
  fieldLabel: {
    fontFamily: fonts.bodyBold,
    fontSize: 13,
    color: colors.navy,
    marginBottom: 8,
  },
  uploadDropzone: {
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.borderStrong,
    backgroundColor: colors.surfaceMuted,
    borderRadius: radii.lg,
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
    gap: 6,
  },
  cameraCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.lime,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  uploadTitle: {
    fontFamily: fonts.headingSemiBold,
    fontSize: 15,
    color: colors.navy,
  },
  uploadHint: {
    fontFamily: fonts.bodyRegular,
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 8,
  },
  uploadButtons: {
    flexDirection: 'row',
    gap: 10,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  previewWrapper: {
    marginBottom: 20,
    gap: 10,
  },
  previewImage: {
    width: '100%',
    height: 220,
    borderRadius: radii.md,
    backgroundColor: colors.imagePlaceholder,
  },
  previewActions: {
    flexDirection: 'row',
    gap: 10,
  },
  categorySection: {
    marginBottom: 16,
  },
  categoryWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  locationSuggestions: {
    gap: 8,
    paddingVertical: 2,
  },
  locPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radii.pill,
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.border,
  },
  locPillText: {
    fontFamily: fonts.bodyRegular,
    fontSize: 12,
    color: colors.textSecondary,
  },
  securityBox: {
    backgroundColor: colors.surfaceMuted,
    borderRadius: radii.md,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  securityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  securityTitle: {
    fontFamily: fonts.headingSemiBold,
    fontSize: 14,
    color: colors.navy,
  },
});
