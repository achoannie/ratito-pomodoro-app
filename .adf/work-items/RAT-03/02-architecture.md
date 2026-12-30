# 02 Architecture: RAT-03

| File | Job |
|---|---|
| `src/notifications/focusNotifications.ts` | all `expo-notifications` calls: setup (Android channel, foreground handler), permission, show "focusing", schedule "time's up", clear |
| `src/notifications/useFocusNotifications.ts` | hook used by Home: reacts when the timer **status or phase** changes (not every second) |
| `src/state/useSettingsStore.tsx` | `notificationsOn` + toggle, now persisted |
| `app/_layout.tsx` | `setupNotifications()` once at start |
| `app.json` | `expo-notifications` plugin |
| `public/sw.js` | `notificationclick`: focus the Ratito tab |

The timer itself is unchanged: the hook only reads `status`, `phase` and `seconds`, so notifications can never break the timer. Every call is wrapped in a `catch`.

Fixed ids (`ratito-focusing`, `ratito-phase-end`) mean a new schedule always replaces the old one: no duplicates.

## Phone vs web
| | Phone (`expo-notifications`) | Web (Notification API) |
|---|---|---|
| Scheduled by | the phone itself, works even when the app is closed | a `setTimeout` in the open tab |
| Shown when | app in background | tab hidden (`document.visibilityState`) |
| Permission | asked when you press Focus | asked **inside** the Focus click (Safari/Firefox need a user gesture) |
| Closed app/tab | works | not possible without server push |

