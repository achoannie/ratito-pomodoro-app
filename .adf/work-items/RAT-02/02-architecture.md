# 02 Architecture: RAT-02

## Data model (`supabase/migrations/20261206_rat02_profiles_focus_sessions.sql`)
**profiles**: `id` (= auth user id, PK), `display_name` (≤20), `avatar_url`, `created_at`
- Created automatically by a trigger on sign-up; existing users are backfilled.
- RLS: read/update own row.

**focus_sessions**: `id uuid` (made on the phone), `user_id` (default `auth.uid()`), `pet_id`, `name`, `mode`, `focused_sec`, `outcome` ('finished' | 'gave_up'), `ended_at`, `local_day`, `created_at`
- CHECK constraints on every enum and range.
- Index `(user_id, ended_at)`.
- RLS: select own, insert own. No update/delete, so streaks can't be edited.

## Logic
```
            finish / give up
Home ──► useProgress.recordX() ──► rules.applySession()  → instant reward on screen
                    │
                    └─► pending[] (AsyncStorage) ──► flush() ──► sessionService.saveSessions() ──► Supabase
login / app opens ──► syncFor(userId): flush → fetchSessions → rules.replay(remote + pending)
app back to foreground ──► flush()
```
- **One rule function** `applySession(progress, session)`: the same code handles a new session and the replay of history, so rewards are always identical.
- `pending` survives restarts; it is only cleared for ids the server accepted.
- `ownerId` in the store: if another user logs in, the local progress is reset before syncing.

## Rejected alternatives
- *Store streak/hearts columns in `profiles`*: two sources of truth that drift apart, and easy to cheat.
- *Compute streak in SQL*: possible later as a view, but the rules would live in two languages.
- *Insert directly, no queue*: you'd lose sessions on bad Wi-Fi.

## Security
- RLS on both tables (verified with a two-user test in Postgres).
- `user_id` comes from the JWT, never from the app.
- `security definer` trigger uses `search_path = ''`.