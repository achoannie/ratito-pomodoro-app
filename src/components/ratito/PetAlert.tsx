import { useTranslate } from '@/i18n';
import type { ReactNode } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { PETS, type Mood, type PetId } from '@/pets/pets';
import { font, palette } from '@/theme/theme';

export type AlertButton = { label: string; onPress: () => void; quiet?: boolean };

const WINDOW = require('../../../assets/notice/notice-blank.png'); // 306 x 264
const BUTTON = require('../../../assets/notice/notice-button.png'); // 120 x 39

// positions measured on your drawing (in px of the exported PNG)
const W = 306;
const H = 264;
const TITLE_BAR = 42; // height of the pink title bar
const CLOSE = { left: 258, top: 8, size: 34 }; // the drawn X (a bit bigger, easier to tap)
const BTN = { w: 120, h: 39 };

type Props = {
    visible: boolean;
    petId: PetId;
    mood: Mood;
    title: string;
    message: ReactNode;
    buttons: AlertButton[];
    onClose: () => void;
};

/** Your drawn notice window; pet, text and buttons are placed on top with code. */
export function PetAlert({ visible, petId, mood, title, message, buttons, onClose }: Props) {
    const translate = useTranslate();
    return (
        <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
            <View style={styles.dim}>
                <View style={styles.window} accessibilityRole="alert">
                    <Image source={WINDOW} style={StyleSheet.absoluteFill} contentFit="fill" />

                    <Text style={styles.title} numberOfLines={1}>{title}</Text>
                    {/* invisible button over the drawn X */}
                    <Pressable onPress={onClose} style={styles.close} accessibilityLabel={translate('common.close')} />

                    <View style={styles.body}>
                        <Image source={PETS[petId].gifs[mood]} style={styles.pet} contentFit="contain" />
                        <Text style={styles.message}>{message}</Text>
                    </View>

                    <View style={styles.buttons}>
                        {buttons.map((b) => (
                            <Pressable
                                key={b.label}
                                onPress={b.onPress}
                                accessibilityRole="button"
                                style={({ pressed }) => [styles.button, b.quiet && styles.quiet, pressed && styles.pressed]}
                            >
                                <Image source={BUTTON} style={StyleSheet.absoluteFill} contentFit="fill" />
                                <Text style={styles.buttonText}>{b.label}</Text>
                            </Pressable>
                        ))}
                    </View>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    dim: { flex: 1, backgroundColor: 'rgba(127,59,43,0.35)', alignItems: 'center', justifyContent: 'center' },
    window: { width: W, height: H },
    title: {
        position: 'absolute',
        left: 16,
        right: 100,
        top: 0,
        height: TITLE_BAR,
        lineHeight: TITLE_BAR,
        ...font.header,
        fontSize: 18,
        color: palette.card,
    },
    close: { position: 'absolute', left: CLOSE.left, top: CLOSE.top, width: CLOSE.size, height: CLOSE.size },
    body: {
        position: 'absolute',
        top: TITLE_BAR + 6,
        left: 14,
        right: 14,
        bottom: BTN.h + 22,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
    },
    pet: { width: 72, height: 72 },
    message: { ...font.body, fontSize: 13, lineHeight: 18, color: palette.ink, textAlign: 'center' },
    buttons: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 16,
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 12,
    },
    button: { width: BTN.w, height: BTN.h, alignItems: 'center', justifyContent: 'center' },
    quiet: { opacity: 0.75 },
    pressed: { transform: [{ translateY: 2 }] },
    buttonText: { ...font.body, fontSize: 16, color: palette.ink },
});