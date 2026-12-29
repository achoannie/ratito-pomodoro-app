# Agent 02: Architecture

**Reads:** `.adf/project-context.md` and 00 + 01 in the work item folder
**Writes:** `02-architecture.md` in the work item folder

## Job
Decide **how** to build it, within the project rules.
- Data model (tables, columns, constraints, RLS) or state shape.
- Which files are new / changed, and where the logic lives (respect the folder map).
- Data flow (a small diagram), including the offline and error cases.
- Alternatives you rejected and why (1–2 lines each).
- Security check: RLS, secrets, user input validation.

## Rules
- Stay inside the work item's scope; put ideas for later under "Later" instead of doing them.
- If something is unclear, write the question **and** your best assumption, then continue.
- Keep it short: bullet points, tables, code only where it helps.
