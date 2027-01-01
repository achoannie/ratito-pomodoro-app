import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {useFonts} from "expo-font";
import { fontFiles } from '@/theme/theme';
import { StyledButton } from '@/components/StyledButton';
import {router} from "expo-router";
import { useEffect } from 'react';
import { setupNotifications } from '@/notifications/focusNotifications';
import { Platform } from 'react-native';
import { useLanguageStore } from '@/state/useLanguageStore';

export default function RootLayout() {
    const [fontsLoaded] = useFonts(fontFiles)

    useEffect(() => { void setupNotifications(); }, []);

    const lang = useLanguageStore((s) => s.lang);
    useEffect(() => {
        if (Platform.OS === 'web') document.documentElement.lang = lang;
    }, [lang]);

    if (!fontsLoaded) return null;
  return (
    <SafeAreaProvider>
      <StatusBar style="auto" />
      <Slot />
    {__DEV__ && (
      <StyledButton
          label="Test button: back to splash screen"
          variant="secondary"
          onPress={() => router.push('/splash')}
      />
    )}
    </SafeAreaProvider>
  );
}