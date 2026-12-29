# 05 Review: RAT-02

| # | Finding | Severity | Result |
|---|---|---|---|
| 1 | Give-up used `yesterdayKey()` from *now*; on replay that must be the session's day → `previousDay(localDay)` | must-fix | fixed in rules.ts |
| 2 | `flush` could remove a session that arrived *during* the upload | must-fix | only removes uploaded ids |
| 3 | Two `syncFor` calls at once (login + re-render) | should-fix | `syncing` flag |
| 4 | Hermes has no `crypto.randomUUID` | must-fix | own `newId()` |
| 5 | Pending sessions of user A are dropped if user B logs in before they synced | nit / accepted | rare; documented |
| 6 | `fetchSessions` loads all rows; fine for a student's history, revisit if > a few thousand | nit | later |

Verdict: ✅ approved after fixes 1–4.
