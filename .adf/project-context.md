# Project context: Ratito

## What it is
A Pomodoro / focus timer where you study **together with a pixel-art pet** (Michi the
calico cat, Perrito the beagle). The real problem it addresses: studying alone feels
lonely and it's easy to give up. The pet keeps you company, reacts to what you do and
"remembers" how much time you spent together.

## Users
Students who study alone (at home, in the library) and want a gentle, cute nudge to keep focusing.

## Stack
- Expo SDK 52 + React Native + TypeScript, Expo Router (`app/`), runs on iOS, Android and web (PWA on Vercel)
- State: zustand (+ `persist` with AsyncStorage)
- Backend: Supabase (auth, Postgres with Row Level Security, later Storage)
- Images: expo-image (GIFs); sound: expo-audio
- Tests: `npm test` (unit, node:test + tsx), Cypress (E2E, web)

## Folder map
| Path | What |
|---|---|
| `app/(auth)` / `app/(app)` | screens before / after login |
| `src/components/ratito/` | Ratito UI pieces (Sheet, PixelButton, TimerPanel…) |
| `src/state/` | zustand stores |
| `src/progress/rules.ts` | streak + hearts rules (pure functions, unit tested) |
| `src/services/` | everything that talks to Supabase |
| `src/timer/` | timer hook (timestamp based) |
| `src/sound/` | `playSound(name)` |
| `supabase/migrations/` | SQL, run in order |
| `assets/` | Anh's own pixel art, fonts, sounds |

## Rules for every agent
1. **Look:** use `palette` and `fonts` from `src/theme/theme.ts` (not the old `colors`). Cards have a 5px darker bottom edge; buttons are `PixelButton`.
2. **Consistent UI:** no native-looking widgets that differ per platform (e.g. build a pixel toggle, not `Switch`).
3. **Accessibility:** every Pressable has `accessibilityRole` + `accessibilityLabel`; these labels are also what the E2E tests click.
4. **Data:** Supabase access only inside `src/services/`. Every table has RLS: users only touch their own rows.
5. **Offline first:** save on the phone first, sync after. The app must never crash or lose a session because the network is gone.
6. **Rewards rules** live in `src/progress/rules.ts` and nowhere else.
7. **Secrets:** never commit `.env`, keys or passwords. Only `EXPO_PUBLIC_*` values go to the app.
8. **Small steps:** one work item = one branch/PR; `npx tsc --noEmit` and `npm test` must pass.

## Reward rules (short)
- A session counts when it is at least **5 minutes**.
- 🍓 **Streak:** days in a row with a counted session.
- ♥ **Ratitude:** 1 heart per 15 focused minutes with a pet, max 5 per pet.
- **Sulk:** giving up turns one pink heart gray; the next counted session heals it.
