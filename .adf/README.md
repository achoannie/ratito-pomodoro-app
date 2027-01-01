# .adf: AI Development Flow for Ratito

Every feature goes through the same 7 agents, in order. Each agent reads the
files before it and writes **one** file in the work item folder.

```
requirement ─► 01 analysis ─► 02 architecture ─► 03 story-writer ─► 04 development
                                                                          │
              07 documenter ◄── 06 testing ◄── 05 code-reviewer ◄─────────┘
```

| Folder | What's in it |
|---|---|
| `project-context.md` | What Ratito is, the stack, the rules every agent follows |
| `agents/` | One prompt per agent: its job, what it reads, what it writes, its checklist |
| `work-items/RAT-xx/` | One folder per feature, holding `00-requirement.md` plus one file per agent |

## How to run a work item
1. Write `work-items/RAT-xx/00-requirement.md` by hand (we don't use Jira).
2. For each agent in order, give your AI assistant this:
   > Act as the agent in `.adf/agents/0N-<name>.md`. Context: `.adf/project-context.md`.
   > Work item: `.adf/work-items/RAT-xx/`. Read every file there, then write your output file.
3. Read the output and fix it if needed **before** you start the next agent. You are the human in the loop.
4. The work item is done when `07-docs.md` exists, tests pass, and it's merged.

## Work items
| ID | Feature | Status |
|---|---|---|
| RAT-01 | Home v5 (timer panel, name sheet, notices) | done |
| RAT-02 | Supabase profiles + focus sessions, streak/hearts from the database | code done, migration + phone test to do |
| RAT-03 | Notifications (native) | code done, phone test to do |
| RAT-04 | Settings + profile edit + avatar via camera (native) | todo |
| RAT-05 | Profile stats | todo |
| RAT-06 | Themes + language (native settings takeover) | themes done, language todo |
| RAT-07 | Biometric unlock (native) | todo |
| RAT-08 | Shelter | todo |
| RAT-09 | E2E tests + README | E2E done (Cypress), README updated |
