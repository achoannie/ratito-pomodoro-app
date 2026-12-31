import { StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import { useTheme } from '@/state/useThemeStore';

export function ThemeBackground() {
    const theme = useTheme();
    return (
        <View style={[StyleSheet.absoluteFill, { backgroundColor: theme.backgroundColor }]} pointerEvents="none">
            <Image
                source={theme.background}
                style={StyleSheet.absoluteFill}
                contentFit="cover"
                transition={500}
            />
        </View>
    );
}
