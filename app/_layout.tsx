import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {useFonts} from "expo-font";
import { fontFiles } from '@/theme/theme';
import { StyledButton } from '@/components/StyledButton';
import {router} from "expo-router";
import { useEffect } from 'react';
import { setupNotifications } from '@/notifications/focusNotifications';

export default function RootLayout() {
    const [fontsLoaded] = useFonts(fontFiles)

    // RAT-03: notification channel + how they behave while the app is open
    useEffect(() => { void setupNotifications(); }, []);

    if (!fontsLoaded) return null;
  return (
    <SafeAreaProvider>
      <StatusBar style="auto" />
      <Slot />
    <StyledButton
        label="Test button: back to splash screen"
        variant="secondary"
        onPress={() => router.push('/splash')}
    />
    </SafeAreaProvider>
  );
}