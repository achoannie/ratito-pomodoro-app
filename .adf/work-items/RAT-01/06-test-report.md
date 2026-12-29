# 06 Test report: RAT-01

| What | How | Result |
|---|---|---|
| Types | `npx tsc --noEmit` | pass (only old Storybook type errors) |
| Reward rules (streak, hearts, sulk, day key) | `npm test` (moved into `src/progress/rules.ts` in RAT-02) | 9/9 |
| Home flow on web | browser (Chrome) during development | pass |

## Manual test (phone + web)
1. Tap the timer: the settings sheet opens; switch to Pomodoro, change minutes, Save. ✅ AC1
2. Press Focus, keep "study", Save: the timer runs and the menu button is gone. ✅ AC2
3. Pause, Give Up, confirm: sad notice; with a pink heart, one turns gray. ✅ AC3
4. Finish a 5-minute timer: happy notice with Ratitude and the streak. ✅ AC4
5. While idle, tap the room: choose Perrito; the room changes. ✅ AC5

E2E (Cypress) for this flow comes in RAT-09.
