import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
    Animated, Easing, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, Text,
    useWindowDimensions,
} from 'react-native';
import { font, palette } from '@/theme/theme';

type Props = { visible: boolean; onClose: () => void; children: ReactNode };

const IN_MS = 260;
const OUT_MS = 200;

/**
 * Shared bottom sheet.
 * The Modal itself doesn't animate (animationType="none"); instead the dim backdrop
 * FADES in while only the card SLIDES up, so the dim doesn't travel with the card.
 */
export function Sheet({ visible, onClose, children }: Props) {
    const { height } = useWindowDimensions();
    const native = Platform.OS !== 'web';

    // stay mounted while the closing animation plays
    const [mounted, setMounted] = useState(visible);
    const fade = useRef(new Animated.Value(0)).current; // 0 = no dim, 1 = full dim
    const slide = useRef(new Animated.Value(1)).current; // 0 = sheet up, 1 = below the screen

    useEffect(() => {
        if (visible) {
            setMounted(true);
            Animated.parallel([
                Animated.timing(fade, { toValue: 1, duration: IN_MS, useNativeDriver: native }),
                Animated.timing(slide, { toValue: 0, duration: IN_MS, easing: Easing.out(Easing.cubic), useNativeDriver: native }),
            ]).start();
        } else if (mounted) {
            Animated.parallel([
                Animated.timing(fade, { toValue: 0, duration: OUT_MS, useNativeDriver: native }),
                Animated.timing(slide, { toValue: 1, duration: OUT_MS, easing: Easing.in(Easing.cubic), useNativeDriver: native }),
            ]).start(({ finished }) => {
                if (finished) setMounted(false);
            });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [visible]);

    const translateY = slide.interpolate({ inputRange: [0, 1], outputRange: [0, height] });

    return (
        <Modal visible={mounted} transparent animationType="none" onRequestClose={onClose}>
            {/* 1. dim backdrop: only fades */}
            <Animated.View style={[styles.backdrop, { opacity: fade }]}>
                <Pressable style={styles.fill} onPress={onClose} accessibilityLabel="Close" />
            </Animated.View>

            {/* 2. the card: only slides. box-none lets taps above the card reach the backdrop */}
            <KeyboardAvoidingView
                style={styles.bottom}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                pointerEvents="box-none"
            >
                <Animated.View style={[styles.sheet, { transform: [{ translateY }] }]}>
                    <Text style={styles.handle}>---</Text>
                    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
                        {children}
                    </ScrollView>
                </Animated.View>
            </KeyboardAvoidingView>
        </Modal>
    );
}

const styles = StyleSheet.create({
    fill: { flex: 1 },
    backdrop: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(127,59,43,0.3)' },
    bottom: { flex: 1, justifyContent: 'flex-end' },
    sheet: {
        maxHeight: '85%',
        backgroundColor: palette.card,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingTop: 4,
    },
    handle: { alignSelf: 'center', ...font.body, fontSize: 16, color: palette.inkSoft, letterSpacing: 2 },
    content: { paddingHorizontal: 20, paddingBottom: 32, gap: 12 },
});
