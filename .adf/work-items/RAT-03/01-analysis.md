# 01 Analysis: RAT-03

## Problem
During a session the phone is usually locked or in another app. Without a reminder you don't know the time is up, and you can't see your session at a glance.

## In scope
- Local notifications only (`expo-notifications`): no server, no push tokens
- "Focusing until ..." while running, "Time's up" at the end of a focus or break phase
- Permission asked the first time you press Focus
- On/off toggle in Settings, remembered after restart

## Out of scope
- Push notifications from a server, friends' notes (later)
- Evening streak reminder (nice to have, later)
- Live Activity / Dynamic Island (needs a custom native build)
- Web/PWA notifications (Vercel, in a browser) when the tab is **closed**: needs server push (subscription + VAPID keys + backend, see "Notification Push" in the README Acknowledgments). Planned with friends' notes.

## Added later (small)
- Web/PWA when the tab is **open in the background**: the browser Notification API, no server.

## Risks / questions
| Question | Answer / assumption |
|---|---|
| App open when the time is up: two alerts? | The foreground handler hides notifications; the pet notice shows instead. |
| Stopwatch has no end time | Only "Focusing with <pet>", no "time's up". |
| Pomodoro switches phase while the app sleeps | JS doesn't run in the background, so the next phase is scheduled when the app opens again. Acceptable. |
| Permission denied | The timer works as before, just without notifications. |

## Acceptance criteria
1. **Given** reminders are on, **when** I start a timer and lock the phone, **then** the lock screen shows "Focusing on *name* until HH:MM".
2. **Given** the app is in the background, **when** the time is up, **then** I get "Time's up! You did it".
3. **Given** I pause, give up or finish, **then** the notifications disappear.
4. **Given** I turn reminders off in Settings, **when** I start a session, **then** no notifications appear (also after restarting the app).
