# 05 Review: RAT-01

| # | Finding | Severity | Result |
|---|---|---|---|
| 1 | Tick didn't update the seconds (`setSeconds(left)` missing) | must-fix | fixed |
| 2 | Phase length used `+ 1000` instead of `* 1000` | must-fix | fixed |
| 3 | DurationRuler sent 0 on mount/unmount and set the timer to 5 min | must-fix | fixed (ignore scroll events until ready) |
| 4 | `dayKey` used `getDate` instead of `getDate()`: the streak never went above 1 | must-fix | fixed (`3d89301`) |
| 5 | Emoji used as icons (strawberry, menu, check, hearts) | should-fix | replaced by PNG icons |
| 6 | Font names lost after the theme refactor (`fonts.bodyF` undefined) | must-fix | fixed: `fontFiles` + `fonts` by job |
| 7 | `Pixelated Elegance.ttf` (space in the name) doesn't load on web | must-fix | renamed to `pixelated-elegance.ttf` |

Verdict: approved.
