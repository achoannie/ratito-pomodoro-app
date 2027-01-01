import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '@/components/ratito/Icon';
import { useMenuStore } from '@/state/useMenuStore';
import { useSessionStore } from '@/state/useSessionStore';
import { useTheme } from '@/state/useThemeStore';

/** Same spot on every page: change it here, and every page follows. */
export const HEADER_TOP = 8; // below the phone's status bar / notch
export const HEADER_SIDE = 16;
const BUTTON = 48;

/**
 * The side-menu button. While a session runs (focus lock) it leaves an empty
 * space of the same size, so nothing next to it jumps.
 */
export function MenuButton() {
    const setOpen = useMenuStore((s) => s.setOpen);
    const focusing = useSessionStore((s) => s.focusing);
    const theme = useTheme();

    if (focusing) return <View style={styles.button} />;

    return (
        <Pressable onPress={() => setOpen(true)} hitSlop={12} style={styles.button} accessibilityLabel="Open menu">
            <Icon name="menu" size={24} style={theme.dark ? { tintColor: theme.onBackground } : undefined} />
        </Pressable>
    );
}

/**
 * The top row of a page: menu button on the left, anything you pass on the right.
 * Put it inside the page (also inside a ScrollView) so it scrolls with the page.
 */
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
