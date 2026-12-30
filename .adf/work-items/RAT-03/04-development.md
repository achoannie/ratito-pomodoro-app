# 04 Development: RAT-03

| File | Change |
|---|---|
| `src/notifications/focusNotifications.ts` | new |
| `src/notifications/useFocusNotifications.ts` | new |
| `src/state/useSettingsStore.tsx` | `notificationsOn`, persisted with AsyncStorage |
| `app/(app)/index.tsx` | `useFocusNotifications(...)` |
| `app/(app)/settings.tsx` | "notifications" card with a switch |
| `app/_layout.tsx` | `setupNotifications()` |
| `app.json` | `expo-notifications` plugin |
| `package.json` | `expo-notifications` (`npx expo install expo-notifications`) |
