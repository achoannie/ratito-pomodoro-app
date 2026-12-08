import { Pressable, StyleSheet, Text, type ViewStyle } from 'react-native';
import { font, palette } from '@/theme/theme';

export type ButtonVariant = 'primary' | 'resume' | 'danger' | 'soft';

const LOOK: Record<ButtonVariant, { face: string; deep: string; ink: string }> = {
    primary: { face: palette.primary, deep: palette.primaryDeep, ink: palette.inkSoft },
    resume: { face: palette.resume, deep: palette.resumeDeep, ink: palette.resumeInk },
    danger: { face: palette.danger, deep: palette.dangerDeep, ink: palette.dangerInk },
    soft: { face: palette.chip, deep: palette.chip, ink: palette.inkSoft },
};

const EDGE = 5; // height of the 3D bottom edge

type Props = {
    label: string;
    onPress: () => void;
    variant?: ButtonVariant;
    disabled?: boolean;
    style?: ViewStyle;
};

/**
 * Figma button: a face with a darker bottom edge.
 * Pressed = the face moves down and the edge gets thinner, so it looks pushed in.
 */
export function PixelButton({ label, onPress, variant = 'primary', disabled, style }: Props) {
    const look = LOOK[variant];
    return (
        <Pressable
            onPress={onPress}
            disabled={disabled}
            accessibilityRole="button"
            style={({ pressed }) => [
                styles.base,
                {
                    backgroundColor: look.face,
                    borderBottomColor: look.deep,
                    borderBottomWidth: pressed ? 2 : EDGE,
                    marginTop: pressed ? EDGE - 2 : 0,
                },
                disabled && styles.disabled,
                style,
            ]}
        >
            <Text style={[styles.label, { color: look.ink }]}>{label}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    base: {
        minWidth: 110,
        paddingVertical: 10,
        paddingHorizontal: 18,
        borderRadius: 10,
        alignItems: 'center',
    },
    label: { ...font.body, fontSize: 22 },
    disabled: { opacity: 0.45 },
});