import { Platform } from 'react-native';

export const colors = {
  // Identidade principal (Figma Fundamentos)
  navy: '#14133C',
  navyLight: '#23215A',
  lime: '#99E508',
  limeDark: '#7EC005',
  limeSoft: '#ECFAD2',

  // Superfícies e fundos
  background: '#F5F6FA',
  surface: '#FFFFFF',
  surfaceMuted: '#F3F3F8',
  imagePlaceholder: '#EDECEF',

  // Textos
  textPrimary: '#14133C',
  textSecondary: '#5C5B75',
  textMuted: '#89899D',
  textOnNavy: '#FFFFFF',
  textOnLime: '#14133C',

  // Bordas e divisores
  border: '#E2E2E6',
  borderStrong: '#C8C8D4',

  // Estados e badges
  badgeEncontradoBg: '#ECFAD2',
  badgeEncontradoText: '#3A5E00',
  badgePerdidoBg: '#FDECEC',
  badgePerdidoText: '#A82424',
  badgeBalcaoBg: '#EEF0F7',
  badgeBalcaoText: '#14133C',
  badgeVerificacaoBg: '#FFFFFF',
  badgeVerificacaoBorder: '#5C5B75',
  badgeDevolvidoBg: '#99E508',
  badgeDevolvidoText: '#14133C',
  badgeExpiradoBg: '#5C5B75',
  badgeExpiradoText: '#FFFFFF',

  danger: '#D93838',
  dangerSoft: '#FDECEC',
  success: '#2E8B57',
};

export const fonts = {
  headingBold: Platform.select({
    web: 'Sora_700Bold, "Sora", system-ui, -apple-system, sans-serif',
    default: 'Sora_700Bold',
  }) as string,
  headingSemiBold: Platform.select({
    web: 'Sora_600SemiBold, "Sora", system-ui, -apple-system, sans-serif',
    default: 'Sora_600SemiBold',
  }) as string,
  bodyRegular: Platform.select({
    web: 'DMSans_400Regular, "DM Sans", system-ui, -apple-system, sans-serif',
    default: 'DMSans_400Regular',
  }) as string,
  bodyMedium: Platform.select({
    web: 'DMSans_500Medium, "DM Sans", system-ui, -apple-system, sans-serif',
    default: 'DMSans_500Medium',
  }) as string,
  bodyBold: Platform.select({
    web: 'DMSans_700Bold, "DM Sans", system-ui, -apple-system, sans-serif',
    default: 'DMSans_700Bold',
  }) as string,
};

export const typography = {
  title: {
    fontFamily: fonts.headingBold,
    fontSize: 24,
    lineHeight: 30,
    color: colors.textPrimary,
  },
  subtitle: {
    fontFamily: fonts.headingSemiBold,
    fontSize: 18,
    lineHeight: 24,
    color: colors.textPrimary,
  },
  button: {
    fontFamily: fonts.headingSemiBold,
    fontSize: 15,
    lineHeight: 20,
  },
  body: {
    fontFamily: fonts.bodyRegular,
    fontSize: 15,
    lineHeight: 22,
    color: colors.textPrimary,
  },
  bodyMedium: {
    fontFamily: fonts.bodyMedium,
    fontSize: 15,
    lineHeight: 22,
    color: colors.textPrimary,
  },
  caption: {
    fontFamily: fonts.bodyRegular,
    fontSize: 13,
    lineHeight: 18,
    color: colors.textSecondary,
  },
  small: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    lineHeight: 16,
    color: colors.textMuted,
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const radii = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  pill: 999,
};

export const shadows = {
  card: Platform.select({
    web: {
      boxShadow: '0px 4px 16px rgba(20, 19, 60, 0.06)',
    },
    ios: {
      shadowColor: '#14133C',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.06,
      shadowRadius: 12,
    },
    android: {
      elevation: 2,
    },
    default: {},
  }),
  floating: Platform.select({
    web: {
      boxShadow: '0px 8px 24px rgba(20, 19, 60, 0.12)',
    },
    ios: {
      shadowColor: '#14133C',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.12,
      shadowRadius: 16,
    },
    android: {
      elevation: 6,
    },
    default: {},
  }),
};

export const breakpoints = {
  tablet: 768,
  desktop: 1024,
  wide: 1280,
};
