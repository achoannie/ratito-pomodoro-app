# 05 Review: RAT-03

| # | Finding | Severity | Result |
|---|---|---|---|
| 1 | Re-scheduling every second (the hook depended on `seconds`) | must-fix | depends on status/phase only; seconds read from a ref |
| 2 | Banner + pet notice at the same time when the app is open | should-fix | foreground handler hides notifications |
| 3 | `expo-notifications` scheduling doesn't exist on web | must-fix | `notificationsSupported` guard |
| 4 | A rejected permission or notification error could crash the session | must-fix | everything wrapped in `catch` |

Verdict: approved.
