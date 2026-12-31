import { Redirect, Slot } from 'expo-router';
import { AppState, Pressable, StyleSheet, View } from 'react-native';
import { useEffect, useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { hasSeenWelcome } from '@/state/session';
import { useAuthStore } from '@/state/useAuthStore';
import { SideMenu } from '@/components/SideMenu';
import { Icon } from '@/components/ratito/Icon';
import { useSessionStore } from '@/state/useSessionStore';
import { ThemeBackground } from '@/components/ratito/ThemeBackground';
import { useTheme } from '@/state/useThemeStore';
import { useProgress } from '@/state/useProgress';


export default function AppLayout() {
    const [menuOpen, setMenuOpen] = useState(false);
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    const insets = useSafeAreaInsets();
    const theme = useTheme();

    // focus lock: no access to menu bar during a session
    const focusing = useSessionStore((state) => state.focusing);
    useEffect(() => {
        if (focusing) setMenuOpen(false);
    }, [focusing])

    // RAT-02: after login, load streak + hearts from Supabase
    const userId = useAuthStore((state) => state.user?.id);
    useEffect(() => {
        if (userId) void useProgress.getState().syncFor(userId);
    }, [userId]);

    // back in the app (maybe online again) -> upload sessions that are still waiting
    useEffect(() => {
        const sub = AppState.addEventListener('change', (state) => {
            if (state === 'active') void useProgress.getState().flush();
        });
        return () => sub.remove();
    }, []);

    if (!hasSeenWelcome()) return <Redirect href="/splash" />;
    if (!isAuthenticated) return <Redirect href="/login" />;

    return (
        <View style={styles.root}>
            <ThemeBackground />
            {/* only the current page, on top of the theme background (no stack of old pages underneath) */}
            <Slot />
            {!focusing && (
                <Pressable
                    onPress={() => setMenuOpen(true)}
                    hitSlop={12}
                    style={[styles.menuButton, { top: insets.top + 12 }]}
                    accessibilityLabel="Open menu"
                >
                    <Icon name="menu" size={24} style={theme.dark ? { tintColor: theme.onBackground } : undefined} />
                </Pressable>
            )}
            
            <SideMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
        </View>
    );
}

const styles = StyleSheet.create({
    root: { flex: 1 },
    menuButton: {
        position: 'absolute',
        left: 16,
        zIndex: 10,
        width: 48,
        height: 48,
        alignItems: 'center',
        justifyContent: 'center',
    },
});