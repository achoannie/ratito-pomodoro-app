<a id="art-top"></a>

<div align="center">
  <h2>｡˚✦⋆ Ratito: art &amp; sprites ⋆✦˚｡</h2>
  <p>How the pets, rooms and little windows of Ratito are drawn, exported and put together.<br>
  <sub>The app itself lives in the <a href="README.md">main README</a>.</sub></p>
</div>

<details>
  <summary>Contents</summary>
  <ol>
    <li><a href="#two-kinds-of-sprites">Two kinds of sprites</a></li>
    <li><a href="#the-companions">The companions</a></li>
    <li><a href="#the-rooms">The rooms</a></li>
    <li><a href="#one-gif-per-scene">One GIF per scene</a></li>
    <li><a href="#sizes-cheat-sheet">Sizes cheat sheet</a></li>
    <li><a href="#workflow">Workflow</a></li>
    <li><a href="#coming-next">Coming next</a></li>
  </ol>
</details>

---

## Two kinds of sprites

Every companion has two sets of sprites, each for a different place in the app:

| | Front-facing | Top-down room |
|---|---|---|
| **Where** | Notice windows (pop-ups) | Focus page |
| **Moods / scenes** | idle, happy, sad | focus, pause, rest |
| **What's in the file** | just the pet | the whole room with the pet in it |
| **Folder** | `assets/pets/<pet>/` | `assets/rooms/<pet>/` |

## The companions

<div align="center">
  <table>
    <tr>
      <td align="center"><img src="assets/pets/michi/michi_idle.gif" width="128" alt="Michi idle"><br><b>Michi</b> · idle</td>
      <td align="center"><img src="assets/pets/michi/michi_happy.gif" width="128" alt="Michi happy"><br><b>Michi</b> · happy</td>
      <td align="center"><img src="assets/pets/perrito/perrito_idle.gif" width="128" alt="Perrito idle"><br><b>Perrito</b> · idle</td>
      <td align="center"><img src="assets/pets/perrito/perrito_happy.gif" width="128" alt="Perrito happy"><br><b>Perrito</b> · happy</td>
    </tr>
  </table>
</div>

**Michi** is a calico cat who was abandoned. Her room is made of found things (a carton box with blankets, mismatched pillows, a little toy mouse), so it feels like she built a home for herself.

**Perrito** is a beagle with a warm, Hispanic-style *casita verde*: herringbone terracotta floor, a checkered tile strip, talavera pots and plants everywhere. He started out as a plain color golden retriever then later changed to beagle with markings to make him as easy to recognise as Michi's patches.

<p align="right">(<a href="#art-top">back to top</a>)</p>

## The rooms

### Michi

<div align="center">
  <table>
    <tr>
      <td align="center"><img src="assets/rooms/michi/michi_focus.gif" width="220" alt="Michi reading during focus"><br><b>focus</b><br><sub>timer running: reading her book</sub></td>
      <td align="center"><img src="assets/rooms/michi/michi_pause.gif" width="220" alt="Michi playing during pause"><br><b>pause</b><br><sub>paused / idle: playing with props</sub></td>
      <td align="center"><img src="assets/rooms/michi/michi_rest.gif" width="220" alt="Michi sleeping in her box"><br><b>rest</b><br><sub>Pomodoro break: napping in her box</sub></td>
    </tr>
  </table>
</div>

### Perrito

<div align="center">
  <table>
    <tr>
      <td align="center"><sub><i>focus coming soon</i></sub></td>
      <td align="center"><img src="assets/rooms/perrito/perrito_pause.gif" width="220" alt="Perrito hanging out by the table"><br><b>pause</b><br><sub>paused / idle: hanging out by the table</sub></td>
      <td align="center"><img src="assets/rooms/perrito/perrito_rest.gif" width="220" alt="Perrito napping on his cushion"><br><b>rest</b><br><sub>Pomodoro break: napping on his green cushion</sub></td>
    </tr>
  </table>
</div>

<p align="right">(<a href="#art-top">back to top</a>)</p>

## One GIF per scene

Each scene is **one complete GIF**: the whole room plus the pet, exported flat from Aseprite. The app just swaps the GIF when the timer changes (running → focus, paused → pause, Pomodoro break → rest).

I first tried stacking the room from separate layers (one PNG per object, only the pet animated), so decor could later be unlocked as rewards. It worked, but it meant a lot of files and code for a feature there's no time for in this project. One GIF per scene is:

- **simpler code:** three files per pet, one `Image` on screen
- **easier to fix:** change something in Aseprite, export, done
- **easier to add pets:** a new pet is just three new GIFs

Inside Aseprite the room is still made of separate layers (one per object), which keeps drawing and editing easy.

<p align="right">(<a href="#art-top">back to top</a>)</p>

## Sizes cheat sheet

Everything is drawn small and scaled up by **whole numbers** (×3) so the pixels stay crisp.

| Thing | Drawn at | In the app (×3) |
|---|---|---|
| Phone screen (reference) | 130 × 281 | 390 × 843 |
| Room | 110 × 110 | 330 × 330 |
| Front-facing pet | 32 × 32 | 96 × 96 |
| Notice window | 104 × 120 | 312 × 360 |
| Big button | 56 × 17 | 168 × 51 |

<div align="center">
  <img src="assets/notice/notice.png" width="208" alt="Notice window frame"><br>
  <sub>The notice window. Text, the pet and the buttons are added by the app.</sub>
</div>

**Drawn vs. coded:** frames, buttons, icons and pets are drawn. All text, layout and button behaviour are code, so nothing has to be redrawn to change a message.

<p align="right">(<a href="#art-top">back to top</a>)</p>

## Workflow and Inspo

### Inspiration

I study top-down pixel art from games I enjoy: **Pony Town**, **Stardew Valley** and **CrossCode**

I use them as references to learn from, not to copy: every sprite, room and prop in Ratito is drawn from scratch by me, in my own style. I know it is time-consuming obviously. But doing this destress me a lot from other academic stress :D

### 1. Early sprites: Clip Studio Paint + pixel-up

The first idle sprites were drawn in Clip Studio Paint. CSP blurs pixels when it enlarges an animation on export, so I built a small Rust CLI for it: **[pixel-up](https://github.com/achoannie/pixel-up)**.

1. Draw on a small canvas (e.g. 64 × 64) and export at **100%** (no scaling = no blur).
2. pixel-up crops one square around the pet (the same for every frame, so it doesn't jump) and enlarges every pixel into a solid block (nearest neighbor).

### 2. Rooms and new sprites: Aseprite

- **One layer per object** (floor, door, plants, props…), so things are easy to move and fix.
- **One layer per pet scene** (`michi_focus`, `michi_pause`, `michi_rest`), each with cels **only inside its own frames**.
- **One tag per scene** on the timeline, covering those frames.
- The room layers have **linked cels**: drawn once on frame 1 and shown on every frame.
- **Palettes:** occastionally I load shared <u>[Lospec](https://lospec.com/palette-list)</u> palettes as `.gpl` files, to give each room its own aesthetic.

### 3. Into the app

`src/rooms/rooms.ts` lists the three GIFs for each pet, and `RoomScene` shows the one that matches the timer.

<p align="right">(<a href="#art-top">back to top</a>)</p>

## Coming next

- [ ] Perrito's focus GIF
- [ ] Sad sprites for Michi and Perrito
- [ ] Pixel timer panel and drawn timer digits
- [ ] App icon

<p align="right">(<a href="#art-top">back to top</a>)</p>
