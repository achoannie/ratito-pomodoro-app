# Changelog

All the notable changes to Ratito, newest first.
The format follows [Keep a Changelog](https://keepachangelog.com): every version has a date and lists what was **Added**, **Changed** or **Fixed**.

<!-- Workflow: write new things under [Unreleased] while you work.
     When you merge to main, rename [Unreleased] to the next version + today's date. -->

## [Unreleased]

### Added
- Settings redesigned from the Figma prototypes: edit your name, sound, focus reminders, colour themes, log-out confirm
- Colour themes: mint polka, pink stars and a new **night** theme;
- Your chosen companion is remembered after a restart
- E2E tests (Cypress): login, a full focus session, choosing a companion, Settings (`npm run e2e`)

### Planned
- Fix the splash screen (cute, matching the new look)
- Redraw the menu and check icons in my own style
- Push notifications from a server (friends' notes, also when the PWA is closed)

## [0.6.0] - 2026-12-30 · Notifications

### Added
- **Notifications** (native feature, RAT-03): "Focusing until ..." on the lock screen while a session runs, and "Time's up!" when it ends in the background; on/off in Settings
- Web/PWA: a browser "Time's up!" notification when the timer ends while Ratito is in a background tab; clicking it brings Ratito back
- Settings are remembered after a restart (sound, volume, notifications)
- ADF work item RAT-03

## [0.5.0] - 2026-12-29 · Supabase sync

### Added
- Sessions saved in Supabase (`profiles` + `focus_sessions`, Row Level Security); streak and Ratitude are recalculated from them, so they match on every device and survive a reinstall (RAT-02)
- Offline queue: sessions wait on the phone and upload when you're back online
- Unit tests for the reward rules (`npm test`)
- ADF folder: project context, 7 agents, work items RAT-01 and RAT-02
- README: "Install the app on your phone" and "Data & sync"

## [0.4.0] - 2026-12-09 · Home v5

### Added
- **Three timer modes:** Timer (ruler, 5–180 min), Stopwatch, and Pomodoro (short + long breaks, long break interval, "Ask before switch")
- **Timer panel:** tap the timer to open *Timer setting*; press **Focus** and name your session (default *study*)
- Bottom sheets with little open/close sounds: timer setting, session name, choose your companion
- **Tap the room** to choose your companion
- **Focus mode:** the menu hides while a session runs
- Give-up dialog ("Give up this session?")
- **Pet notices:** a drawn pixel window with your happy or sad pet, random messages and what you earned
- **Rewards:** strawberry streak, Ratitude hearts (15 min = 1 heart, max 5 per pet), sulk hearts after giving up, empty hearts
- Mint polka-dot and pink stars backgrounds, one shared palette (`palette`)
- Pixel fonts by job: Pixelify Sans (text), Rainyhearts (small text), Pixelated Elegance (titles), Kuchibue (signature)
- PNG icons for everything (strawberry, hearts, menu, check) instead of emoji or text symbols
- My signature at the bottom of the menu, linking to my GitHub
- Settings footer with a heart icon and the Kuchibue signature

### Changed
- Home screen rebuilt around the room and the timer panel
- README and ART.md updated for phase 2

### Fixed
- Streak stayed at 1: the day key used `getDate` instead of `getDate()`, so every day in a month looked the same

## [0.3.0] - 2026-11-29 · Pixel rooms

### Added
- Michi's room drawn in Aseprite: one GIF per scene (focus, pause, rest)
- Perrito's room with plants and talavera pots (pause + rest), and his happy sprite
- Michi's happy sprite and the notice window art
- The focus page shows the pet's room GIF (focus while running, pause otherwise)
- App icon / logo
- ART.md: how the sprites and rooms are made

### Changed
- Perrito redesigned from a golden retriever into a beagle
- Rooms switched from stacked layers to one complete GIF per scene
- Sprites folder cleaned up

### Fixed
- A sound effect that got lost came back

## [0.2.0] - 2026-11-15 · PWA (phase 1)

### Added
- Installable PWA: manifest, service worker, offline cache
- Sound effects: start, pause, finish, give up, switch pet
- Settings: account info, sound on/off, strawberry volume, log out
- Home page with the animated pet, timer, strawberry counter and side menu
- Work-in-progress pages for the menu (Profile, Shelter, Friends, Themes)
- Demo login in the README so the teacher can log in

### Changed
- Project renamed to **Ratito**
- README with sprites, live demo link and tables

## [0.1.0] - 2026-10-29 · First screens

### Added
- Fonts and the splash screen layout
- Login, register and logout with Supabase (`authService`, `useAuthStore`)
- Splash first, then the login page if you're not logged in
- "Coming soon" page
- Michi (calico cat) and Perrito (dog) GIF sprites, sorted by mood
- Home page with the animated pet, time, strawberry counter and side menu
- Waving heart effect
- Mock button to go back to the splash screen from every page

### Changed
- Starter primitives adjusted for Ratito; shorter imports

## [0.0.0] - 2026-09-15 · Starter code

### Added
- UCLL Mobile Applications starter code by **Niels Jacobs**: Expo + React Native, Storybook, Supabase, theming, authentication and PWA support

# source
https://keepachangelog.com