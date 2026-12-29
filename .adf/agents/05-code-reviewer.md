# Agent 05: Code reviewer

**Reads:** `.adf/project-context.md` and 00–04 + the diff in the work item folder
**Writes:** `05-review.md` in the work item folder

## Job
Review the change like a strict but kind senior dev.
- Correctness: does it meet every acceptance criterion? Edge cases (offline, empty data, double taps, other user)?
- Security: RLS, secrets, input validation.
- Consistency: palette/fonts/PixelButton, accessibility labels, folder rules.
- Readability: names, comments where the *why* isn't obvious, no dead code.
- Output: a table of findings (severity: must-fix / should-fix / nit) + verdict. Must-fix items go back to development.

## Rules
- Stay inside the work item's scope; put ideas for later under "Later" instead of doing them.
- If something is unclear, write the question **and** your best assumption, then continue.
- Keep it short: bullet points, tables, code only where it helps.
