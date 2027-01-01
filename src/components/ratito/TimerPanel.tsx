import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTimerSettings } from '@/state/useTimerSettings';
import type { useTimer } from '@/timer/useTimer';
import { formatTime } from '@/timer/format';
import { PixelButton } from '@/components/ratito/PixelButton';
import { font, palette } from '@/theme/theme';
import { useTheme } from '@/state/useThemeStore';
import { useTranslate } from '@/i18n';
import { DEFAULT_SESSION_NAME } from '@/state/useTimerSettings';

type Timer = ReturnType<typeof useTimer>;


type Props = {
    timer: Timer;
    /** tap the digits (idle only) -> Timer settings */
    onOpenSettings: () => void;
    /** Focus (idle) -> name the session first */
    onFocus: () => void;
    /** continue after a pomodoro phase (ask before switch) */
    onStart: () => void;
    onPause: () => void;
    onResume: () => void;
    onFinish: () => void;
    onAskGiveUp: () => void;
};

/**
 * Forest-style timer on the home screen: big digits + the buttons for the current status.
 * While idle the digits show the chosen length; tapping them opens the session sheet.
 */
export function TimerPanel({ timer, onOpenSettings, onFocus, onStart, onPause, onResume, onFinish, onAskGiveUp }: Props) {
    const { mode, sessionName } = useTimerSettings();
    const idle = timer.status === 'idle';
    const theme = useTheme();
    const translate = useTranslate();
    const name = sessionName === DEFAULT_SESSION_NAME ? translate('timer.defaultName') : sessionName;

    // small line above the digits
    const label = idle
        ? `${translate(`mode.${mode}`).toLowerCase()} >`
        : mode === 'pomodoro' && timer.phase === 'break'
            ? translate(timer.breakKind === 'long' ? 'timer.longBreak' : 'timer.shortBreak')
            : mode === 'pomodoro'
                ? translate('timer.round', { name, round: timer.rounds + 1 })
                : name;

    return (
        <View style={styles.wrap}>
            <Pressable
                onPress={onOpenSettings}
                disabled={!idle}
                style={styles.digitsButton}
                accessibilityRole="button"
                accessibilityLabel={idle ? translate('timer.tapHint', { time: formatTime(timer.seconds) }) : formatTime(timer.seconds)}
            >
                <Text style={[styles.label, { color: theme.onBackgroundSoft }]} numberOfLines={1}>{label}</Text>
                <Text style={[styles.digits, { color: theme.onBackground }]}>{formatTime(timer.seconds)}</Text>
            </Pressable>

            <View style={styles.row}>
                {idle && <PixelButton label={translate('timer.focus')} onPress={onFocus} style={styles.main} />}
                {timer.status === 'running' && <PixelButton label={translate('timer.pause')} onPress={onPause} style={styles.main} />}

                {timer.status === 'paused' && (
                    <>
                        <PixelButton label={translate('timer.resume')} variant="resume" onPress={onResume} />
                        {timer.canFinish
                            ? <PixelButton label={translate('timer.finish')} onPress={onFinish} />
                            : <PixelButton label={translate('timer.giveUp')} variant="danger" onPress={onAskGiveUp} />}
                    </>
                )}

                {timer.status === 'waiting' && (
                    <>
                        <PixelButton label={translate(timer.phase === 'focus' ? 'timer.focus' : 'timer.break')} onPress={onStart} />
                        <PixelButton label={translate('timer.finish')} variant="soft" onPress={onFinish} />
                    </>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    wrap: { alignItems: 'center', gap: 8, paddingBottom: 32 },
    digitsButton: { alignItems: 'center' },
    label: { ...font.body, fontSize: 18, color: palette.inkSoft, maxWidth: 300 },
    digits: { ...font.body, fontSize: 80, color: palette.ink, lineHeight: 92 },
    row: { flexDirection: 'row', gap: 16, minHeight: 56, alignItems: 'flex-start' },
    main: { minWidth: 190 },
});