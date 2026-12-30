# 06 Test report: RAT-03

| What | How | Result |
|---|---|---|
| Types | `npx tsc --noEmit` with `expo-notifications` installed | pass |
| Web build still works | `npx expo export -p web` | pass |
| Lock screen + time's up | **real phone or Android emulator, Expo Go** (README steps 1-7) | to do |
| Web: time's up in a background tab | Chrome, README "How to test on the web" | to do |

Native notifications can't be tested in a browser, so the phone test is the real proof: follow the README "How to test" and tick AC 1-4.
