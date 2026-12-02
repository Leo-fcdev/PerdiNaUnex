import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  useFonts as useSoraFonts,
  Sora_600SemiBold,
  Sora_700Bold,
} from '@expo-google-fonts/sora';
import {
  useFonts as useDMSansFonts,
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_700Bold,
} from '@expo-google-fonts/dm-sans';
import { ItemsProvider } from './src/context/ItemsContext';
import { AppNavigator } from './src/navigation/AppNavigator';

export default function App() {
  useSoraFonts({
    Sora_600SemiBold,
    Sora_700Bold,
  });

  useDMSansFonts({
    DMSans_400Regular,
    DMSans_500Medium,
    DMSans_700Bold,
  });

  return (
    <SafeAreaProvider>
      <ItemsProvider>
        <StatusBar style="dark" />
        <AppNavigator />
      </ItemsProvider>
    </SafeAreaProvider>
  );
}
