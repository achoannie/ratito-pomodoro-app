# 07 Docs: RAT-02

**Changelog:** Sessions are now saved in Supabase. Streak and hearts are recalculated from your sessions, so they're the same on every device and survive a reinstall. It works offline; sessions upload when you're back online.

**To do once:** run `supabase/migrations/20261206_rat02_profiles_focus_sessions.sql` in the Supabase SQL editor.

**New command:** `npm test` runs the unit tests for the reward rules.

README: added a "Data & sync" section and the `npm test` command.
