import React from 'react';
import {
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useItems } from '../context/ItemsContext';
import { breakpoints, colors, fonts, radii, shadows } from '../styles/theme';
import { ScreenName } from '../types';
import { Logo } from './Logo';

interface NavItem {
  key: ScreenName;
  label: string;
  mobileLabel: string;
  icon: keyof typeof Ionicons.glyphMap;
  activeIcon: keyof typeof Ionicons.glyphMap;
  badgeCount?: number;
}

interface ResponsiveLayoutProps {
  currentScreen: ScreenName;
  onNavigate: (screen: ScreenName) => void;
  children: React.ReactNode;
}

export const ResponsiveLayout: React.FC<ResponsiveLayoutProps> = ({
  currentScreen,
  onNavigate,
  children,
}) => {
  const { width } = useWindowDimensions();
  const isDesktop = width >= breakpoints.tablet;
  const { claims, toast, clearToast } = useItems();

  const pendingClaimsCount = claims.filter((c) => c.status === 'em_verificacao').length;

  const desktopNavItems: NavItem[] = [
    {
      key: 'Home',
      label: 'Início',
      mobileLabel: 'Início',
      icon: 'home-outline',
      activeIcon: 'home',
    },
    {
      key: 'Search',
      label: 'Pesquisar objetos',
      mobileLabel: 'Pesquisar',
      icon: 'search-outline',
      activeIcon: 'search',
    },
    {
      key: 'Register',
      label: 'Cadastrar objeto',
      mobileLabel: 'Publicar',
      icon: 'add-circle-outline',
      activeIcon: 'add-circle',
    },
    {
      key: 'Requests',
      label: 'Minhas solicitações',
      mobileLabel: 'Solicitações',
      icon: 'document-text-outline',
      activeIcon: 'document-text',
      badgeCount: claims.length > 0 ? claims.length : undefined,
    },
    {
      key: 'DeskPanel',
      label: 'Painel do balcão',
      mobileLabel: 'Balcão',
      icon: 'grid-outline',
      activeIcon: 'grid',
      badgeCount: pendingClaimsCount > 0 ? pendingClaimsCount : undefined,
    },
  ];

  const mobileNavItems = desktopNavItems.slice(0, 4);

  const isNavActive = (key: ScreenName) => {
    if (currentScreen === 'Details' && key === 'Search') return true;
    return currentScreen === key;
  };

  if (isDesktop) {
    return (
      <View style={styles.desktopRoot}>
        {/* Sidebar inspirada no Painel do Balcão do Figma */}
        <View style={styles.sidebar}>
          <Pressable onPress={() => onNavigate('Home')} style={styles.sidebarLogo}>
            <Logo variant="dark" size="md" showTagline />
          </Pressable>

          <View style={styles.sidebarDivider} />

          <Text style={styles.sidebarSectionLabel}>NAVEGAÇÃO</Text>
          <View style={styles.sidebarMenu}>
            {desktopNavItems.map((item) => {
              const active = isNavActive(item.key);
              return (
                <Pressable
                  key={item.key}
                  onPress={() => onNavigate(item.key)}
                  accessibilityRole="button"
                  style={({ pressed }) => [
                    styles.sidebarItem,
                    active && styles.sidebarItemActive,
                    pressed && !active && styles.sidebarItemPressed,
                  ]}
                >
                  <Ionicons
                    name={active ? item.activeIcon : item.icon}
                    size={20}
                    color={active ? colors.navy : 'rgba(255,255,255,0.82)'}
                  />
                  <Text
                    style={[
                      styles.sidebarItemText,
                      active && styles.sidebarItemTextActive,
                    ]}
                  >
                    {item.label}
                  </Text>
                  {item.badgeCount ? (
                    <View
                      style={[
                        styles.sidebarBadge,
                        active && styles.sidebarBadgeActive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.sidebarBadgeText,
                          active && styles.sidebarBadgeTextActive,
                        ]}
                      >
                        {item.badgeCount}
                      </Text>
                    </View>
                  ) : null}
                </Pressable>
              );
            })}
          </View>

          <View style={styles.sidebarFooter}>
            <View style={styles.campusCard}>
              <Ionicons name="school-outline" size={18} color={colors.lime} />
              <View style={{ flex: 1 }}>
                <Text style={styles.campusCardTitle}>Campus Unex</Text>
                <Text style={styles.campusCardSub}>
                  Secretaria Acadêmica · 08h às 21h
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Área principal centralizada */}
        <View style={styles.desktopMain}>
          {toast && (
            <Pressable onPress={clearToast} style={[styles.toast, shadows.floating]}>
              <Ionicons
                name={toast.tone === 'success' ? 'checkmark-circle' : 'information-circle'}
                size={20}
                color={colors.lime}
              />
              <Text style={styles.toastText}>{toast.message}</Text>
            </Pressable>
          )}
          <View style={styles.desktopContentWrapper}>{children}</View>
        </View>
      </View>
    );
  }

  // Layout Mobile Nativo (Android Expo Go / viewport mobile)
  return (
    <SafeAreaView style={styles.mobileRoot}>
      {toast && (
        <Pressable onPress={clearToast} style={[styles.toastMobile, shadows.floating]}>
          <Ionicons
            name={toast.tone === 'success' ? 'checkmark-circle' : 'information-circle'}
            size={18}
            color={colors.lime}
          />
          <Text style={styles.toastText}>{toast.message}</Text>
        </Pressable>
      )}

      <View style={styles.mobileContent}>{children}</View>

      {/* Barra de navegação inferior fiel ao Figma (pílula verde-limão ativa) */}
      <View style={styles.bottomBar}>
        {mobileNavItems.map((item) => {
          const active = isNavActive(item.key);
          return (
            <Pressable
              key={item.key}
              onPress={() => onNavigate(item.key)}
              accessibilityRole="button"
              accessibilityLabel={item.label}
              style={styles.bottomTab}
            >
              <View style={[styles.bottomIconPill, active && styles.bottomIconPillActive]}>
                <Ionicons
                  name={active ? item.activeIcon : item.icon}
                  size={20}
                  color={active ? colors.navy : colors.textSecondary}
                />
              </View>
              <Text style={[styles.bottomLabel, active && styles.bottomLabelActive]}>
                {item.mobileLabel}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  desktopRoot: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: colors.background,
  },
  sidebar: {
    width: 264,
    backgroundColor: colors.navy,
    paddingHorizontal: 18,
    paddingVertical: 24,
    justifyContent: 'flex-start',
  },
  sidebarLogo: {
    paddingHorizontal: 6,
    marginBottom: 18,
  },
  sidebarDivider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.1)',
    marginBottom: 18,
  },
  sidebarSectionLabel: {
    fontFamily: fonts.bodyBold,
    fontSize: 11,
    letterSpacing: 1,
    color: 'rgba(255,255,255,0.45)',
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  sidebarMenu: {
    gap: 6,
  },
  sidebarItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: radii.md,
  },
  sidebarItemActive: {
    backgroundColor: colors.lime,
  },
  sidebarItemPressed: {
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  sidebarItemText: {
    flex: 1,
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    color: 'rgba(255,255,255,0.88)',
  },
  sidebarItemTextActive: {
    fontFamily: fonts.headingSemiBold,
    color: colors.navy,
  },
  sidebarBadge: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    paddingHorizontal: 6,
    backgroundColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sidebarBadgeActive: {
    backgroundColor: colors.navy,
  },
  sidebarBadgeText: {
    fontFamily: fonts.bodyBold,
    fontSize: 11,
    color: colors.surface,
  },
  sidebarBadgeTextActive: {
    color: colors.lime,
  },
  sidebarFooter: {
    marginTop: 'auto',
    paddingTop: 16,
  },
  campusCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: 'rgba(255,255,255,0.07)',
    padding: 12,
    borderRadius: radii.md,
  },
  campusCardTitle: {
    fontFamily: fonts.headingSemiBold,
    fontSize: 13,
    color: colors.surface,
  },
  campusCardSub: {
    fontFamily: fonts.bodyRegular,
    fontSize: 11,
    color: 'rgba(255,255,255,0.65)',
    marginTop: 2,
  },
  desktopMain: {
    flex: 1,
    backgroundColor: colors.background,
    position: 'relative',
  },
  desktopContentWrapper: {
    flex: 1,
    width: '100%',
    maxWidth: 1140,
    alignSelf: 'center',
  },
  mobileRoot: {
    flex: 1,
    backgroundColor: colors.background,
  },
  mobileContent: {
    flex: 1,
  },
  bottomBar: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 8,
    paddingBottom: 10,
    paddingHorizontal: 8,
  },
  bottomTab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  bottomIconPill: {
    paddingHorizontal: 16,
    paddingVertical: 5,
    borderRadius: radii.pill,
  },
  bottomIconPillActive: {
    backgroundColor: colors.lime,
  },
  bottomLabel: {
    fontFamily: fonts.bodyRegular,
    fontSize: 11,
    color: colors.textSecondary,
  },
  bottomLabelActive: {
    fontFamily: fonts.bodyBold,
    color: colors.navy,
  },
  toast: {
    position: 'absolute',
    top: 20,
    right: 24,
    zIndex: 100,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.navy,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: radii.md,
    maxWidth: 420,
  },
  toastMobile: {
    position: 'absolute',
    top: 12,
    left: 16,
    right: 16,
    zIndex: 100,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.navy,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: radii.md,
  },
  toastText: {
    flex: 1,
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.surface,
  },
});
