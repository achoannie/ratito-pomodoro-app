import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { inRange, useTimerSettings, type Range } from '@/state/useTimerSettings';
import { font, palette } from '@/theme/theme';

type Props = {
    id: string;
    label?: string;
    value: number;
    range: Range;
    onChange: (n: number) => void;
};

/**
 * Small Figma number box. A valid number is saved right away;
 * anything else turns the box red and blocks Start (via badInputs).
 */
export function NumberBox({ id, label, value, range, onChange }: Props) {
    const setInputError = useTimerSettings((s) => s.setInputError);
    const [text, setText] = useState(String(value));
    const [bad, setBad] = useState(false);

    const onType = (raw: string) => {
        const digits = raw.replace(/[^0-9]/g, '');
        setText(digits);
        const n = Number(digits);
        const ok = digits !== '' && inRange(n, range);
        setBad(!ok);
        setInputError(id, !ok);
        if (ok) onChange(n);
    };

    return (
        <View style={styles.wrap}>
            {label && <Text style={styles.label}>{label}</Text>}
            <TextInput
                value={text}
                onChangeText={onType}
                keyboardType="number-pad"
                maxLength={3}
                style={[styles.box, bad && styles.bad]}
                accessibilityLabel={label ?? id}
                accessibilityHint={`${range.min} to ${range.max}`}
            />
            {bad && <Text style={styles.error}>{range.min}–{range.max}</Text>}
        </View>
    );
}

const styles = StyleSheet.create({
    wrap: { gap: 4 },
    label: { ...font.small, fontSize: 16, color: palette.inkSoft },
    box: {
        width: 64,
        paddingVertical: 6,
        paddingHorizontal: 10,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: palette.chip,
        backgroundColor: palette.chip,
        ...font.body,
        fontSize: 16,
        color: palette.inkSoft,
    },
    bad: { borderColor: palette.danger },
    error: { ...font.small, fontSize: 16, color: palette.danger },
});