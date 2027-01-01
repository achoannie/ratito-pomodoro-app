import { useEffect, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { DEFAULT_SESSION_NAME, useTimerSettings } from '@/state/useTimerSettings';
import { Sheet } from '@/components/ratito/Sheet';
import { PixelButton } from '@/components/ratito/PixelButton';
import { font, palette } from '@/theme/theme';
import { useTranslate } from '@/i18n';

type Props = {
    visible: boolean;
    onClose: () => void;
    /** Save = keep the name and start the session */
    onSave: () => void;
};

/**
 * Opens when you press Focus: name the session (optional, default "study"), then Save to start.
 * The name is also saved when you tap out of the field.
 */
export function NameSheet({ visible, onClose, onSave }: Props) {
    const s = useTimerSettings();
    const translate = useTranslate();
    // the field shows nothing for the default, so the placeholder "study" shows instead
    const [text, setText] = useState('');

    // every time the sheet opens, start from the saved name
    useEffect(() => {
        if (visible) setText(s.sessionName === DEFAULT_SESSION_NAME ? '' : s.sessionName);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [visible]);

    const saveName = () => s.setSessionName(text); // empty -> "study"

    const duration =
        s.mode === 'countdown' ? `${s.timerMin}m`
            : s.mode === 'countup' ? translate('nameSheet.open')
                : `${s.focusMin}m + ${s.shortBreakMin}m`;

    return (
        <Sheet visible={visible} onClose={onClose}>
            <Text style={styles.title}>{translate('nameSheet.title')}</Text>

            <TextInput
                value={text}
                onChangeText={setText}
                onBlur={saveName}             // tapping out of the field saves it
                onSubmitEditing={() => {      // "done" on the keyboard = save + start
                    saveName();
                    onSave();
                }}
                placeholder={translate('timer.defaultName')}
                placeholderTextColor={palette.inkSoft}
                maxLength={40}
                returnKeyType="done"
                style={styles.input}
                accessibilityLabel={translate('nameSheet.a11y')}
            />

            <View style={styles.tiles}>
                <View style={styles.tile}>
                    <Text style={styles.tileLabel}>{translate('nameSheet.mode')}</Text>
                    <Text style={styles.tileValue}>{translate(`mode.${s.mode}`)}</Text>
                </View>
                <View style={styles.tile}>
                    <Text style={styles.tileLabel}>{translate('nameSheet.duration')}</Text>
                    <Text style={styles.tileValue}>{duration}</Text>
                </View>
            </View>

            <PixelButton
                label={translate('common.save')}
                onPress={() => {
                    saveName();
                    onSave();
                }}
                style={styles.wide}
            />
        </Sheet>
    );
}

const styles = StyleSheet.create({
    title: { ...font.header, fontSize: 22, color: palette.ink, textAlign: 'center' },
    input: {
        backgroundColor: palette.chip,
        borderRadius: 12,
        paddingHorizontal: 14,
        paddingVertical: 14,
        ...font.body,
        fontSize: 16,
        color: palette.ink,
    },
    tiles: { flexDirection: 'row', gap: 12 },
    tile: { flex: 1, backgroundColor: palette.chip, borderRadius: 12, paddingVertical: 10, alignItems: 'center', gap: 2 },
    tileLabel: { ...font.small, fontSize: 16, color: palette.inkSoft },
    tileValue: { ...font.body, fontSize: 17, color: palette.inkSoft },
    wide: { alignSelf: 'stretch' },
});