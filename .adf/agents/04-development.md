# Agent 04: Development

**Reads:** `.adf/project-context.md` and 00–03 in the work item folder
**Writes:** `04-development.md` in the work item folder

## Job
Write the code, story by story.
- Follow `project-context.md` rules (palette, services, a11y labels, offline first).
- After each story: `npx tsc --noEmit` and `npm test`.
- In `04-development.md`: list the changed files with one line each, and any decisions that differ from the architecture (and why).

## Rules
- Stay inside the work item's scope; put ideas for later under "Later" instead of doing them.
- If something is unclear, write the question **and** your best assumption, then continue.
- Keep it short: bullet points, tables, code only where it helps.
