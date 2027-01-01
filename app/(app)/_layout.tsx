import { Redirect, Slot } from 'expo-router';
import { AppState, StyleSheet, View } from 'react-native';
import { useEffect } from 'react';
import { hasSeenWelcome } from '@/state/session';
import { useAuthStore } from '@/state/useAuthStore';
import { SideMenu } from '@/components/SideMenu';
import { useSessionStore } from '@/state/useSessionStore';
import { ThemeBackground } from '@/components/ratito/ThemeBackground';
import { useProgress } from '@/state/useProgress';
import { useMenuStore } from '@/state/useMenuStore';


export default function AppLayout() {
    const menuOpen = useMenuStore((s) => s.open);
    const setMenuOpen = useMenuStore((s) => s.setOpen);
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

    // focus lock: no access to menu bar during a session
    const focusing = useSessionStore((state) => state.focusing);
    useEffect(() => {
        if (focusing) setMenuOpen(false);
    }, [focusing])

    // after login, load streak + hearts from Supabase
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
            <SideMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
        </View>
    );
}

const styles = StyleSheet.create({
    root: { flex: 1 },
});