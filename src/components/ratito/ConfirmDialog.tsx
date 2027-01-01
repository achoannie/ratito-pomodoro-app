import { useTranslate } from '@/i18n';
import { Modal, StyleSheet, Text, View } from 'react-native';
import { PixelButton } from '@/components/ratito/PixelButton';
import { font, palette } from '@/theme/theme';

type Props = {
    visible: boolean;
    title: string;
    message: string;
    confirmLabel: string;
    cancelLabel?: string;
    onConfirm: () => void;
    onCancel: () => void;
};

/** Small Figma dialog, e.g. "Give up this session?" */
export function ConfirmDialog({ visible, title, message, confirmLabel, cancelLabel, onConfirm, onCancel }: Props) {
    const translate = useTranslate();
    return (
        <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
            <View style={styles.dim}>
                <View style={styles.card} accessibilityRole="alert">
                    <Text style={styles.title}>{title}</Text>
                    <Text style={styles.message}>{message}</Text>
                    <View style={styles.row}>
                        <PixelButton label={cancelLabel ?? translate('common.no')} variant="soft" onPress={onCancel} style={styles.button} />
                        <PixelButton label={confirmLabel} variant="danger" onPress={onConfirm} style={styles.button} />
                    </View>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    dim: { flex: 1, backgroundColor: 'rgba(127,59,43,0.35)', alignItems: 'center', justifyContent: 'center', padding: 24 },
    card: {
        width: '100%',
        maxWidth: 300,
        backgroundColor: palette.card,
        borderRadius: 16,
        padding: 20,
        gap: 12,
        alignItems: 'center',
        shadowColor: palette.cardShadow,
        shadowOpacity: 0.6,
        shadowRadius: 12,
        elevation: 8,
    },
    title: { ...font.header, fontSize: 20, color: palette.ink, textAlign: 'center' },
    message: { ...font.body, fontSize: 13, color: palette.inkSoft, textAlign: 'center', lineHeight: 20 },
    row: { flexDirection: 'row', gap: 14, marginTop: 4 },
    button: { minWidth: 96 },
});