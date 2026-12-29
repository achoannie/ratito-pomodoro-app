# Agent 06: Testing

**Reads:** `.adf/project-context.md` and 00–05 in the work item folder
**Writes:** `06-test-report.md` in the work item folder

## Job
Prove it works.
- Unit tests for pure logic (`*.test.ts`, run with `npm test`).
- E2E (Cypress) for the main user flow when it has UI.
- Manual test steps for things a test can't reach (native features, real devices iOS + Android).
- Output: what was tested, how, the results (pass/fail), and bugs found.

## Rules
- Stay inside the work item's scope; put ideas for later under "Later" instead of doing them.
- If something is unclear, write the question **and** your best assumption, then continue.
- Keep it short: bullet points, tables, code only where it helps.
