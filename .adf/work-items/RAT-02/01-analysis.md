# 01 Analysis: RAT-02

## Problem
Progress is stored only in AsyncStorage (`ratito-progress`). It is lost on reinstall and differs per device and per platform (phone vs PWA). For a "companion" app that's painful: your pet "forgets" you.

## In scope
- Tables `profiles` and `focus_sessions` with RLS.
- Save each session (finished + gave up) with pet, name, mode, focused seconds, end time, local day.
- After login: load sessions → compute streak + hearts.
- Offline: queue sessions on the phone, upload later.
- Different account on the same phone → no mixing.

## Out of scope (later)
- Profile picture upload (RAT-04), stats screen (RAT-05).
- Editing/deleting sessions.
- Server-side computed streak (a SQL view); not needed at this size.

## Touched code
`src/state/useProgress.ts`, `app/(app)/index.tsx` (record calls), `app/(app)/_layout.tsx` (sync after login), new `src/services/sessionService.ts`.

## Risks / questions
| Question | Answer / assumption |
|---|---|
| Time zones: whose "day" counts for the streak? | The phone's local day, stored as `local_day` when the session ends. |
| Same session uploaded twice after a retry? | The phone makes the UUID; the insert ignores duplicates. |
| Store totals (streak, minutes) or raw sessions? | Raw sessions; totals are always recomputed from them, so they can never get out of sync. |
| Old local progress from before RAT-02? | It has no session rows, so it can't be uploaded; the first sync starts from the database. (Only test data so far.) |
| Demo login? | Has no Supabase account → stays local only. |

## Acceptance criteria
1. **Given** I'm logged in, **when** I finish or give up a session, **then** a row appears in `focus_sessions` with my user id.
2. **Given** I have sessions in Supabase, **when** I log in on a new device, **then** I see the same streak and hearts.
3. **Given** I'm offline, **when** I finish a session, **then** I still get my rewards, and the session is uploaded when I'm back online.
4. **Given** two users, **when** user B queries sessions, **then** B never sees A's rows and can't insert rows as A.
5. **Given** a session under 5 minutes, **then** it is saved but gives no streak/hearts (rules unchanged).
