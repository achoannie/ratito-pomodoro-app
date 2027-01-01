import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '@/components/ratito/Icon';
import { useMenuStore } from '@/state/useMenuStore';
import { useSessionStore } from '@/state/useSessionStore';
import { useTheme } from '@/state/useThemeStore';
import { useTranslate } from '@/i18n';

export const HEADER_TOP = 8;
export const HEADER_SIDE = 16;
const BUTTON = 48;

export function MenuButton() {
    const setOpen = useMenuStore((s) => s.setOpen);
    const focusing = useSessionStore((s) => s.focusing);
    const theme = useTheme();
    const translate = useTranslate();

    if (focusing) return <View style={styles.button} />;

    return (
        <Pressable onPress={() => setOpen(true)} hitSlop={12} style={styles.button} accessibilityLabel={translate('menu.open')}>
            <Icon name="menu" size={24} style={theme.dark ? { tintColor: theme.onBackground } : undefined} />
        </Pressable>
    );
}

export function MenuRow({ children }: { children?: ReactNode }) {
    const insets = useSafeAreaInsets();
    return (
        <View style={[styles.row, { paddingTop: insets.top + HEADER_TOP }]}>
            <MenuButton />
            {children}
        </View>
    );
}

const styles = StyleSheet.create({
    button: { width: BUTTON, height: BUTTON, alignItems: 'center', justifyContent: 'center' },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: HEADER_SIDE,
        minHeight: BUTTON,
    },
});
