# 04 Development: RAT-02

| File | Change |
|---|---|
| `supabase/migrations/20261206_rat02_profiles_focus_sessions.sql` | new: tables, RLS, trigger, backfill |
| `src/progress/rules.ts` | new: all reward rules, pure |
| `src/progress/rules.test.ts` | new: 9 unit tests |
| `src/services/sessionService.ts` | new: Supabase insert/select, snake_case ↔ camelCase |
| `src/state/useProgress.ts` | rewritten: uses rules, pending queue, `syncFor`, `flush`, persist v1 |
| `app/(app)/index.tsx` | `recordFinish/recordGiveUp(petId, { focusedSec, mode, name })` |
| `app/(app)/_layout.tsx` | sync after login, flush on foreground |
| `package.json` | `tsx` dev dependency, `npm test` script |

Differences from architecture: none.
