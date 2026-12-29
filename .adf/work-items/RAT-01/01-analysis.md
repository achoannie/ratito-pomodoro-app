# 01 Analysis: RAT-01

## Problem
Studying alone feels lonely and it's easy to give up. The home screen is where the user spends all their focus time, so it has to feel like time **with** the pet, and reward finishing without punishing giving up too hard.

## In scope
- Three timer modes, timer settings in a bottom sheet, session name
- Room GIF per scene (focus / pause / rest), pet picker
- Focus mode (menu hidden), give-up confirm, pet notices with random messages
- Rewards saved **on the phone** (streak, Ratitude, sulk)
- Pixel fonts, PNG icons, sounds for sheets and dialogs

## Out of scope
- Saving rewards online (RAT-02), notifications (RAT-03), settings/profile (RAT-04)

## Acceptance criteria
1. **Given** I'm idle, **when** I tap the timer, **then** the timer settings sheet opens and I can pick a mode and minutes.
2. **Given** I press Focus, **when** I save a name (or keep "study"), **then** the session starts and the menu button disappears.
3. **Given** a session is running, **when** I press Give Up and confirm, **then** a sad notice shows, and one pink heart turns gray (if I have one).
4. **Given** I finish a session of 5+ minutes, **then** a happy notice shows what I earned, the streak counts today, and the pet gains Ratitude (1 heart per 15 min, max 5).
5. **Given** I'm idle, **when** I tap the room, **then** I can choose Michi or Perrito.
