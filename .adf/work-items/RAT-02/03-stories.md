# 03 Stories: RAT-02

### S1: Database
*As a user I want my sessions stored safely so only I can see them.*
- [x] Migration with `profiles`, `focus_sessions`, RLS, trigger, backfill
- [x] Run in Supabase SQL editor
- Test: SQL two-user RLS check (manual, see 06)

### S2: Rules as pure functions
*As a developer I want the reward rules in one pure module so they can be tested and replayed.*
- [x] `src/progress/rules.ts`: `applySession`, `replay`, `shownStreak`, `previousDay`, `newId`
- [x] `src/progress/rules.test.ts`, `npm test`
- Test: unit (AC 5)

### S3: Save + sync
*As a user I want my progress saved online and loaded on any device.*
- [x] `src/services/sessionService.ts` (`saveSessions`, `fetchSessions`)
- [x] `useProgress`: `pending`, `flush`, `syncFor`, `ownerId`, persist v1 migration
- [x] Home passes `{ focusedSec, mode, name }`
- [x] `_layout`: sync after login, flush when the app becomes active
- Test: manual (AC 1–3), E2E later in RAT-09
