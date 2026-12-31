import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTimerSettings } from '@/state/useTimerSettings';
import type { useTimer } from '@/timer/useTimer';
import { formatTime } from '@/timer/format';
import { PixelButton } from '@/components/ratito/PixelButton';
import { font, palette } from '@/theme/theme';
import { useTheme } from '@/state/useThemeStore';

type Timer = ReturnType<typeof useTimer>;

const MODE_LABEL = { countdown: 'timer', countup: 'stopwatch', pomodoro: 'pomodoro' } as const;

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
    const theme = useTheme(); // digits sit on the background: light on the night theme

    // small line above the digits
    const label = idle
        ? `${MODE_LABEL[mode]} >`                       // tap hint: opens the settings
        : mode === 'pomodoro' && timer.phase === 'break'
            ? `${timer.breakKind} break`
            : mode === 'pomodoro'
                ? `${sessionName} · round ${timer.rounds + 1}`
                : sessionName;

    return (
        <View style={styles.wrap}>
            <Pressable
                onPress={onOpenSettings}
                disabled={!idle}
                style={styles.digitsButton}
                accessibilityRole="button"
                accessibilityLabel={idle ? `${formatTime(timer.seconds)}. Tap to change the timer settings` : formatTime(timer.seconds)}
            >
                <Text style={[styles.label, { color: theme.onBackgroundSoft }]} numberOfLines={1}>{label}</Text>
                <Text style={[styles.digits, { color: theme.onBackground }]}>{formatTime(timer.seconds)}</Text>
            </Pressable>

            <View style={styles.row}>
                {idle && <PixelButton label="Focus" onPress={onFocus} style={styles.main} />}
                {timer.status === 'running' && <PixelButton label="Pause" onPress={onPause} style={styles.main} />}

                {timer.status === 'paused' && (
                    <>
                        <PixelButton label="Resume" variant="resume" onPress={onResume} />
                        {timer.canFinish
                            ? <PixelButton label="Finish" onPress={onFinish} />
                            : <PixelButton label="Give Up" variant="danger" onPress={onAskGiveUp} />}
                    </>
                )}

                {timer.status === 'waiting' && (
                    <>
                        <PixelButton label={timer.phase === 'focus' ? 'Focus' : 'Break'} onPress={onStart} />
                        <PixelButton label="Finish" variant="soft" onPress={onFinish} />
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