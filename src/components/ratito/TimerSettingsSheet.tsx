import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
    FOCUS_RANGE, LONG_BREAK_RANGE, LONG_EVERY_RANGE, SHORT_BREAK_RANGE, TIMER_RANGE,
    useTimerSettings, type TimerMode,
} from '@/state/useTimerSettings';
import { MIN_REWARD_MIN } from '@/state/useProgress';
import { Sheet } from '@/components/ratito/Sheet';
import { DurationRuler } from '@/components/ratito/DurationRuler';
import { NumberBox } from '@/components/ratito/NumberBox';
import { RCheckbox } from '@/components/ratito/RCheckbox';
import { PixelButton } from '@/components/ratito/PixelButton';
import { font, palette } from '@/theme/theme';
import { useTranslate } from '@/i18n';

const MODES: TimerMode[] = ['countdown', 'countup', 'pomodoro'];

type Props = { visible: boolean; onClose: () => void };

/** The full "Timer setting" from the Figma, as a popup. Settings save as you change them; Save just closes. */
export function TimerSettingsSheet({ visible, onClose }: Props) {
    const badInputs = useTimerSettings((s) => s.badInputs);
    // don't let the sheet close while a number box is invalid
    const close = () => {
        if (badInputs.length === 0) onClose();
    };
    return (
        <Sheet visible={visible} onClose={close}>
            <SettingsContent onSave={close} />
        </Sheet>
    );
}

function SettingsContent({ onSave }: { onSave: () => void }) {
    const s = useTimerSettings();
    const translate = useTranslate();

    return (
        <>
            <Text style={styles.title}>{translate('timerSheet.title')}</Text>
            <Text style={styles.section}>{translate('timerSheet.mode')}</Text>
            <View style={styles.segment}>
                {MODES.map((m) => (
                    <Pressable
                        key={m}
                        onPress={() => s.setMode(m)}
                        style={[styles.segmentItem, s.mode === m && styles.segmentOn]}
                        accessibilityRole="button"
                        accessibilityState={{ selected: s.mode === m }}
                    >
                        <Text style={styles.segmentText}>{translate(`mode.${m}`)}</Text>
                    </Pressable>
                ))}
            </View>

            {s.mode === 'countdown' && (
                <>
                    <Text style={styles.hint}>{translate('timerSheet.countdownHint')}</Text>
                    <Text style={styles.minutes}>{s.timerMin} min</Text>
                    <DurationRuler value={s.timerMin} {...TIMER_RANGE} onChange={s.setTimerMin} />
                </>
            )}

            {s.mode === 'countup' && (
                <Text style={styles.hint}>
                    {translate('timerSheet.countupHint', { min: MIN_REWARD_MIN })}
                </Text>
            )}

            {s.mode === 'pomodoro' && (
                // key per mode: fresh boxes, so half-typed text doesn't carry over
                <View key="pomodoro" style={styles.pomo}>
                    <View style={styles.boxRow}>
                        <NumberBox id="focus" label={translate('timerSheet.focus')} value={s.focusMin} range={FOCUS_RANGE} onChange={s.setFocusMin} />
                        <NumberBox id="short" label={translate('timerSheet.shortBreak')} value={s.shortBreakMin} range={SHORT_BREAK_RANGE} onChange={s.setShortBreakMin} />
                        <NumberBox id="long" label={translate('timerSheet.longBreak')} value={s.longBreakMin} range={LONG_BREAK_RANGE} onChange={s.setLongBreakMin} />
                    </View>
                    <View style={styles.intervalRow}>
                        <Text style={styles.boxLabel}>{translate('timerSheet.interval')}</Text>
                        <NumberBox id="every" value={s.longEvery} range={LONG_EVERY_RANGE} onChange={s.setLongEvery} />
                    </View>
                    <RCheckbox label={translate('timerSheet.ask')} checked={s.askBeforeNext} onChange={s.setAskBeforeNext} />
                </View>
            )}

            <PixelButton label={translate('common.save')} onPress={onSave} disabled={s.badInputs.length > 0} style={styles.mainButton} />
        </>
    );
}

const styles = StyleSheet.create({
    title: { ...font.header, fontSize: 22, color: palette.ink, textAlign: 'center' },
    section: { ...font.body, fontSize: 20, color: palette.ink },
    segment: { flexDirection: 'row', padding: 4, borderRadius: 10, backgroundColor: palette.chip },
    segmentItem: { flex: 1, paddingVertical: 8, borderRadius: 8, alignItems: 'center' },
    segmentOn: { backgroundColor: palette.chipOn },
    segmentText: { ...font.body, fontSize: 15, color: palette.inkSoft },
    hint: { ...font.small, fontSize: 16, color: palette.inkSoft, lineHeight: 20 },
    minutes: { ...font.body, fontSize: 30, color: palette.ink, textAlign: 'center' },
    pomo: { gap: 12 },
    boxRow: { flexDirection: 'row', justifyContent: 'space-between' },
    intervalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    boxLabel: { ...font.small, fontSize: 16, color: palette.inkSoft },
    mainButton: { alignSelf: 'center', minWidth: 190 },
});