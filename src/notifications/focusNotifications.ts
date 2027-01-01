import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import { translateNow } from '@/i18n';

/**
 * RAT-03: notifications.
 *
 * Phone app (native feature, expo-notifications, scheduled ON the phone, no server):
 * - "Focusing on study until 14:30" while a session runs (visible on the lock screen)
 * - "Time's up!" when the focus or break ends while the app is in the background
 *
 * Web / PWA (browser Notification API, no server):
 * - only "Time's up!", and only while Ratito is still open in a background tab.
 *   A closed tab can't be reached without server push (see README roadmap).
 */

const isWeb = Platform.OS === 'web';
const webCanNotify = isWeb && typeof window !== 'undefined' && 'Notification' in window;

/** Can this device show Ratito notifications at all? */
export const notificationsSupported = !isWeb || webCanNotify;

const CHANNEL_ID = 'focus';
const ID_FOCUSING = 'ratito-focusing';
const ID_PHASE_END = 'ratito-phase-end';
const WEB_ICON = '/icons/icon-192.png';

let ready = false;
let webTimer: ReturnType<typeof setTimeout> | null = null;

/** Call once at app start: how notifications look while the app is open + the Android channel. */
export async function setupNotifications() {
    if (isWeb || ready) return;
    ready = true;

    // the app is open -> the pet notice already shows, so no banner on top of it
    Notifications.setNotificationHandler({
        handleNotification: async () => ({
            shouldShowAlert: false,
            shouldPlaySound: false,
            shouldSetBadge: false,
        }),
    });

    if (Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
            name: translateNow('notif.channel'),
            importance: Notifications.AndroidImportance.HIGH,
            vibrationPattern: [0, 200, 120, 200],
            lightColor: '#FF8FAA',
        });
    }
}

/**
 * May we show notifications? With `ask: true` the user is asked (once).
 * On web, call it straight from a button press: Safari and Firefox only
 * allow the question right after a tap or click.
 */
export async function ensurePermission({ ask = true }: { ask?: boolean } = {}): Promise<boolean> {
    if (!notificationsSupported) return false;

    if (isWeb) {
        // no `await` before requestPermission, so the browser still sees the click
        if (Notification.permission === 'granted') return true;
        if (Notification.permission === 'denied' || !ask) return false;
        return (await Notification.requestPermission()) === 'granted';
    }

    const current = await Notifications.getPermissionsAsync();
    if (current.granted) return true;
    if (!ask || !current.canAskAgain) return false;
    const asked = await Notifications.requestPermissionsAsync();
    return asked.granted;
}

const clock = (d: Date) => `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;

/** The text of the "time's up" notification (same on phone and web). */
const timesUp = (phase: 'focus' | 'break', petName: string) =>
    phase === 'focus'
        ? { title: translateNow('notif.timesUpTitle'), body: translateNow('notif.timesUpBody', { name: petName }) }
        : { title: translateNow('notif.breakOverTitle'), body: translateNow('notif.breakOverBody', { name: petName }) };

/** Web: show it through the service worker (Android Chrome needs that), else directly. */
async function showWebNotification(title: string, body: string) {
    try {
        const registration = await navigator.serviceWorker?.getRegistration();
        if (registration) {
            await registration.showNotification(title, { body, icon: WEB_ICON, badge: WEB_ICON, tag: ID_PHASE_END });
        } else {
            new Notification(title, { body, icon: WEB_ICON, tag: ID_PHASE_END });
        }
    } catch {
        // a notification problem must never break the timer
    }
}

/**
 * Session running: show "focusing until ..." now, and schedule "time's up" for the end.
 * `endsAt` is null for the stopwatch (no end time): then only the first notification.
 */
export async function notifyRunning(opts: { petName: string; phase: 'focus' | 'break'; endsAt: Date | null; sessionName: string }) {
    if (!notificationsSupported) return;
    await clearFocusNotifications();

    const { petName, phase, endsAt, sessionName } = opts;
    const ms = endsAt ? endsAt.getTime() - Date.now() : 0;

    if (isWeb) {
        // the tab is open (the timer runs in it), so a normal timeout works.
        // Only notify when the user is looking at another tab or app.
        if (!endsAt || ms < 1000) return;
        const { title, body } = timesUp(phase, petName);
        webTimer = setTimeout(() => {
            webTimer = null;
            if (document.visibilityState === 'hidden') void showWebNotification(title, body);
        }, ms);
        return;
    }

    const doing = phase === 'focus' ? translateNow('notif.focusingOn', { session: sessionName }) : translateNow('notif.onBreak');
    await Notifications.scheduleNotificationAsync({
        identifier: ID_FOCUSING,
        content: {
            title: endsAt ? translateNow('notif.until', { doing, time: clock(endsAt) }) : translateNow('notif.with', { doing, name: petName }),
            body: phase === 'focus' ? translateNow('notif.studying', { name: petName }) : translateNow('notif.napping', { name: petName }),
            sticky: true, // Android: can't be swiped away while the session runs
            autoDismiss: false,
        },
        trigger: Platform.OS === 'android' ? { channelId: CHANNEL_ID } : null,
    });

    if (!endsAt) return;
    const seconds = Math.round(ms / 1000);
    if (seconds < 1) return;
    await Notifications.scheduleNotificationAsync({
        identifier: ID_PHASE_END,
        content: { ...timesUp(phase, petName), sound: true },
        trigger: {
            type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
            seconds,
            channelId: CHANNEL_ID,
        },
    });
}

/** Paused, finished, given up or idle: remove both. */
export async function clearFocusNotifications() {
    if (isWeb) {
        if (webTimer) clearTimeout(webTimer);
        webTimer = null;
        return;
    }
    await Promise.all([
        Notifications.cancelScheduledNotificationAsync(ID_PHASE_END),
        Notifications.dismissNotificationAsync(ID_FOCUSING),
        Notifications.dismissNotificationAsync(ID_PHASE_END),
    ]).catch(() => {});
}
