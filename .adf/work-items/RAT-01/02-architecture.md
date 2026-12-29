# 02 Architecture: RAT-01

## State (zustand)
| Store | What |
|---|---|
| `useTimerSettings` | mode, minutes per mode, long-break interval, ask-before-switch, session name, invalid inputs |
| `useSessionStore` | `focusing`: hides the menu in `(app)/_layout.tsx` |
| `useProgress` | streak, last focus day, bonds per pet (minutes + sulk); persisted with AsyncStorage |

## Timer
`src/timer/useTimer.ts` is **timestamp based** (it stores when the phase ends, not a countdown that ticks), so it stays correct when the app is in the background or the phone is slow. Callbacks (`onFinish`, `onGiveUp`, `onPhaseEnd`) go through a ref so they always see the latest state.

## UI
- `Sheet` (shared bottom sheet: dim fade + slide), used by `TimerSettingsSheet`, `NameSheet`, `PetPicker`
- `ConfirmDialog` (give up), `PetAlert` (drawn notice window + pet + message)
- `TimerPanel`, `Hearts`, `StrawberryCounter`, `PixelButton`, `NumberBox`, `DurationRuler`, `RCheckbox`, `Icon`
- Rooms: one GIF per scene (`src/rooms/rooms.ts`, `RoomScene`)

## Look
One `palette` and fonts by job in `src/theme/theme.ts` (Pixelify Sans, Rainyhearts, Pixelated Elegance, Kuchibue). Icons are PNGs, never emoji.
