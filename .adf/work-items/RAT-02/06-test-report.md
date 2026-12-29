# 06 Test report: RAT-02

| What | How | Result |
|---|---|---|
| Reward rules (day key, 5-min minimum, streak +1 / same day / reset, hearts per 15 min, max 5, sulk + heal, give-up without hearts, replay order) | `npm test` (9 unit tests) | ✅ 9/9 |
| Migration runs on Postgres | ran the SQL on Postgres 16 with a minimal fake `auth` schema | ✅ |
| Profile trigger + backfill | insert user → profile row exists | ✅ |
| RLS: user sees only own sessions | user A inserts, user B selects → 0 rows | ✅ |
| RLS: can't insert as someone else | B inserts with A's `user_id` → "violates row-level security" | ✅ |
| Duplicate retry | same id twice with `on conflict do nothing` → 1 row | ✅ |
| Types | `npx tsc --noEmit` | ✅ |

## Manual test (do this on your phone, real account)
1. Run the migration in Supabase → SQL Editor.
2. Log in, do a 5-min countdown, finish it. In Supabase → Table editor → `focus_sessions` there is 1 row. ✅ AC1
3. Log in on the web version (or reinstall): same 🍓 and ♥. ✅ AC2
4. Airplane mode → finish a session → rewards show. Airplane mode off, go to home screen and back → the row appears. ✅ AC3
