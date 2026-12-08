import { Pressable, StyleSheet, Text, View } from 'react-native';
import { font, palette } from '@/theme/theme';
import { Icon } from '@/components/ratito/Icon';

type Props = { label: string; checked: boolean; onChange: (checked: boolean) => void };

export function RCheckbox({ label, checked, onChange }: Props) {
    return (
        <Pressable
            onPress={() => onChange(!checked)}
            style={styles.row}
            accessibilityRole="checkbox"
            accessibilityState={{ checked }}
        >
            <View style={[styles.box, checked && styles.boxOn]}>
                {checked && <Icon name="check" size={10} />}
            </View>
            <Text style={styles.label}>{label}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    box: {
        width: 22,
        height: 22,
        borderWidth: 2,
        borderRadius: 4,
        borderColor: palette.inkSoft,
        alignItems: 'center',
        justifyContent: 'center',
    },
    boxOn: { backgroundColor: palette.primary },
    label: { ...font.body, fontSize: 18, color: palette.inkSoft },
});