import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { PET_IDS, PETS, type PetId } from '@/pets/pets';
import { heartsView, useProgress } from '@/state/useProgress';
import { Sheet } from '@/components/ratito/Sheet';
import { Icon } from '@/components/ratito/Icon';
import { font, palette } from '@/theme/theme';
import { useTranslate } from '@/i18n';

type Props = {
    visible: boolean;
    current: PetId;
    onPick: (id: PetId) => void;
    onClose: () => void;
};

/**
 * Tap the room -> choose your companion.
 * Later the same sheet can be the starter "adopt a pet" screen after sign-up.
 */
export function PetPicker({ visible, current, onPick, onClose }: Props) {
    const bonds = useProgress((s) => s.bonds);
    const translate = useTranslate();

    return (
        <Sheet visible={visible} onClose={onClose}>
            <View style={styles.body}>
                <Text style={styles.title}>{translate('picker.title')}</Text>

                <View style={styles.row}>
                    {PET_IDS.map((id) => {
                        const { pink, sulk } = heartsView(bonds[id] ?? { minutes: 0, sulk: 0 });
                        const selected = id === current;
                        return (
                            <Pressable
                                key={id}
                                onPress={() => onPick(id)}
                                style={styles.pet}
                                accessibilityRole="button"
                                accessibilityState={{ selected }}
                                accessibilityLabel={translate('picker.hearts', { name: PETS[id].name, pink }) + (sulk ? translate('picker.sulking', { sulk }) : '')}
                            >
                                <View style={[styles.sprite, selected && styles.selected]}>
                                    <Image source={PETS[id].gifs.idle} style={styles.gif} contentFit="contain" />
                                    <Text style={styles.name}>{PETS[id].name.toLowerCase()}</Text>
                                </View>
                                <View style={styles.hearts}>
                                    {Array.from({ length: pink }, (_, i) => <Icon key={`p${i}`} name="heartFull" size={14} />)}
                                    {Array.from({ length: sulk }, (_, i) => <Icon key={`s${i}`} name="heartSulk" size={14} />)}
                                </View>
                            </Pressable>
                        );
                    })}
                    {/* a locked slot: more pets are coming */}
                    <View style={[styles.pet, styles.locked]}>
                        <View style={styles.sprite}>
                            <Text style={styles.question}>?</Text>
                            <Text style={styles.soon}>{translate('picker.soon')}</Text>
                        </View>
                    </View>
                </View>

                <Text style={styles.hint}>{translate('picker.hint')}</Text>
            </View>
        </Sheet>
    );
}

const styles = StyleSheet.create({
    body: { alignItems: 'center', gap: 12 },
    title: { ...font.header, fontSize: 22, color: palette.ink, textAlign: 'center' },
    row: { flexDirection: 'row', gap: 12, justifyContent: 'center' },
    pet: { alignItems: 'center', gap: 4 },
    sprite: { width: 92, paddingVertical: 8, borderRadius: 10, alignItems: 'center' },
    selected: { backgroundColor: palette.primary },
    gif: { width: 64, height: 64 },
    name: { ...font.body, fontSize: 14, color: palette.inkSoft },
    hearts: { flexDirection: 'row', gap: 2, minHeight: 18, alignItems: 'center' },
    locked: { opacity: 0.6 },
    question: { ...font.body, fontSize: 40, color: palette.inkSoft, height: 64, lineHeight: 64 },
    soon: { ...font.small, fontSize: 16, color: palette.inkSoft, textAlign: 'center' },
    hint: { ...font.body, fontSize: 16, color: palette.inkSoft },
});
