import { useEffect, useRef } from 'react';
import { Platform } from 'react-native';
import type { Phase, Status } from '@/timer/useTimer';
import type { TimerMode } from '@/state/useTimerSettings';
import { useSettingsStore } from '@/state/useSettingsStore';
import { clearFocusNotifications, ensurePermission, notifyRunning } from '@/notifications/focusNotifications';

type Args = {
    status: Status;
    phase: Phase;
    mode: TimerMode;
    /** remaining seconds (countdown / pomodoro) or elapsed (stopwatch) */
    seconds: number;
    petName: string;
    sessionName: string;
};

/**
 * Call this straight from the Focus button press.
 * Browsers (Safari, Firefox) only allow the permission question right after a click.
 */
export function askNotificationPermission() {
    if (!useSettingsStore.getState().notificationsOn) return;
    void ensurePermission().catch(() => {});
}

/**
 * Keeps the notifications in step with the timer on Home.
 * Only reacts when the status or phase changes (not every second).
 */
export function useFocusNotifications({ status, phase, mode, seconds, petName, sessionName }: Args) {
    const enabled = useSettingsStore((s) => s.notificationsOn);
    const secondsRef = useRef(seconds);
    secondsRef.current = seconds;

    useEffect(() => {
        let cancelled = false;
        (async () => {
            if (!enabled || status !== 'running') {
                await clearFocusNotifications();
                return;
            }
            // phone: may ask here. web: only check, the Focus button already asked
            if (!(await ensurePermission({ ask: Platform.OS !== 'web' })) || cancelled) return;
            const endsAt = mode === 'countup' ? null : new Date(Date.now() + secondsRef.current * 1000);
            await notifyRunning({ petName, phase, endsAt, sessionName });
        })().catch(() => {
            // a notification problem must never break the timer
        });
        return () => {
            cancelled = true;
        };
    }, [enabled, status, phase, mode, petName, sessionName]);

    // leaving Home (e.g. log out) -> nothing left behind
    useEffect(() => () => void clearFocusNotifications(), []);
}
