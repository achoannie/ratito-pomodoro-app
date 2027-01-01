<a id="readme-top"></a>

<div align="center">
  <img src="./assets/icons/favicon.png" height=100 width=100 />
  <h2 align="center">｡˚✦⋆ Ratito ⋆✦˚｡</h2>

  <p align="center">
    <em>focus un ratito</em> — a cozy pixel-pet focus timer, so you never have to study alone.
    <br />
    <br />
    <a href="https://ratito-pomodoro-app.vercel.app"><strong>✦ Try the live demo ✦</strong></a>
    <br />
    <sub>demo login in <a href="#usage">Usage</a></sub>
    <br />
    <br />
    <a href="#getting-started"><strong>Run it locally »</strong></a>
    ·
    <a href="#usage">How it works</a>
    ·
    <a href="#roadmap">Roadmap</a>
    ·
    <a href="ART.md">Art &amp; sprites ✎</a>
    ·
    <a href="CHANGELOG.md">Changelog</a>
  </p>
</div>

<!-- TABLE OF CONTENTS -->
<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#meet-the-companions">Meet the companions</a></li>
        <li><a href="#how-the-rewards-work">How the rewards work</a></li>
        <li><a href="#target-audience">Target Audience</a></li>
        <li><a href="#competitors">Competitors</a></li>
        <li><a href="#built-with">Built With</a></li>
        <li><a href="#art--sprites">Art &amp; sprites</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
      </ul>
    </li>
    <li>
      <a href="#usage">Usage</a>
      <ul>
        <li><a href="#native-feature-notifications">Native feature: notifications</a></li>
        <li><a href="#install-the-app-on-your-phone">Install the app on your phone</a></li>
      </ul>
    </li>
    <li><a href="#roadmap">Roadmap</a></li>
    <li><a href="#project-structure">Project Structure</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><a href="#acknowledgments">Acknowledgments</a></li>
  </ol>
</details>



<!-- ABOUT THE PROJECT -->
## About The Project

<!-- Add a screenshot of the Home screen here once it's final:
[![Ratito Screen Shot][product-screenshot]](#) -->

**Ratito** is a Pomodoro-style focus app where a little pixel pet keeps you company while you work.
*"Un ratito"* is Spanish for *"a little while"* — exactly how long a focus session is (and it also sounds like *little rat*, though so far, there isn't any rats yet for the sprites). 

Studying or working alone for hours can feel lonely, boring and hard to keep up. Some pomodoro apps only track time.
Ratito turns focus time into **time spent with/for someone**:

* **Three timer modes** — **Timer** (scroll a ruler to pick 5–180 min, Forest-style), **Stopwatch** (counts up until you stop) and **Pomodoro** (focus, short break, long break and how many rounds until the long break; it switches by itself, or asks first if you tick *"Ask before switch"*).
* **A pixel companion? pet? competnion!** — your companion (Perrito, Michi, …) lives in its own little pixel room on the focus page. It reads while you focus, plays with its toys when you pause, and naps during Pomodoro breaks. **Tap the room** to choose your companion.
* **Focus mode** — once the timer runs, the menu disappears: all you see is your pet and the timer. Finish or give up to get the menu back.
* **Pet notices** — when a session ends, a little pixel window pops up with your companion: proud and happy when you finish (*"You nailed it!"* and other random messages), a bit sad but still loving when you give up.
* <img src="assets/icons/strawberry.png" width="16" alt=""> **Strawberries** — your **streak**: how many days in a row you finished a session.
* <img src="assets/icons/heart_full.png" width="16" alt=""> **Ratitude** — every companion earns its own hearts from the time you spend together. *(The punny name came from a dream.)*
* <img src="assets/icons/heart_sulk.png" width="16" alt=""> **Sulk hearts** — give up and one of your pet's hearts turns gray and sulks for a bit, until your next finished session cheers it up.
* <img src="assets/icons/heart_empty.png" width="16" alt=""> **Empty hearts** — the hearts you haven't earned yet with this pet. Every 15 focused minutes together fills one up.
* **Not alone** *(planned)* — add friends, see who's focusing, and leave each other little notes that are delivered when a session ends.

The design should be **calm, cozy and whimsical**: hand-drawn pixel art, soft colors, slow animations — a focus app that feels like a small, cute place rather than a bland productivity dashboard.

### Meet the companions
*More companions in production (✧˶˘ ᵕ ˘˶)*
<div align="center">
    <table>
    <tr>
        <td align="center">
        <img src="assets/pets/perrito/perrito_idle.gif" width="128" alt="Perrito"><br>
        <b>Perrito</b>
        </td>
        <td align="center">
        <img src="assets/pets/michi/michi_idle.gif" width="128" alt="Michi"><br>
        <b>Michi</b>
        </td>
    </tr>
    </table>
</div>

Each companion has two kinds of sprites: **front-facing** ones for the notices (idle, happy, sad) and a **top-down room** for the focus page.
Curious how they're made? → **[Art & sprites process](ART.md)**

### How the rewards work

| | What it means | How it changes |
|---|---|---|
| <img src="assets/icons/strawberry.png" width="16" alt=""> Strawberries | days in a row you focused | +1 on the first finished session of the day · miss a day → back to 0 |
| <img src="assets/icons/heart_full.png" width="16" alt=""> Ratitude | your bond with **this** pet | 1 heart per **15 focused minutes** together, up to 5 hearts |
| <img src="assets/icons/heart_sulk.png" width="16" alt=""> Sulk heart | your pet is a little sad | giving up turns one heart gray · your next finished session turns it pink again |
| <img src="assets/icons/heart_empty.png" width="16" alt=""> Empty heart | a heart you haven't earned yet | fills up pink after the next 15 focused minutes with this pet |

A session counts when it's **at least 5 minutes**. Shorter ones just give no rewards: no guilt.

Ratitude: <img src="assets/icons/heart_full.png" width="16"><img src="assets/icons/heart_full.png" width="16"><img src="assets/icons/heart_empty.png" width="16"><img src="assets/icons/heart_empty.png" width="16"><img src="assets/icons/heart_empty.png" width="16">


### Target Audience

* **Students or anyone** working on a project who want to keep track of how much time they spend on it.
* People who want a **gentle push to stay productive** without pressure or guilt.
* People who enjoy *a sprinkle of* **whimsical and cute aesthetic** besides the focusing function.
* Fans of **cute animals, collecting, decor and gacha-style rewards**.
* People who like to **express themselves** and make their space their own.
* Anyone who feels **lonely while studying or working** and wants a companion (or friends) by their side.

### Competitors

| App | What it does | How Ratito is different |
|---|---|---|
| **Forest** | Grow a sprite tree while you stay off your phone, or pay a subscription to plant an actual tree | Ratito's reward is a *relationship*: a pet that reacts to you and grows Ratitude |
| **Focus Tree** | Similar reward system focus timer with 3D NFTs collection to decorate your garden | Hand-drawn pixel pets, a cozy whimsical style and a social/notes layer against loneliness |

Both are established apps backed by bigger teams or organization that have been around for years. Ratito focuses on something they don't: **companionship and a personal, cute aesthetic**.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Built With

* [![Expo][Expo-badge]][Expo-url]
* [![React Native][ReactNative-badge]][ReactNative-url]
* [![TypeScript][TypeScript-badge]][TypeScript-url]
* [![Supabase][Supabase-badge]][Supabase-url]
* **Expo Router** — file-based navigation
* **Zustand** — app state (auth, timer settings, streak and Ratitude), saved on the phone with **AsyncStorage**
* **Figma** — UI design (timer card, notices, palette)
* **Pixel fonts** — Pixelify Sans for text, Rainyhearts for small text, Pixelated Elegance for titles, Kuchibue for my signature
* **expo-image** — animated pixel-art GIFs
* **Clip Studio Paint** & **Aseprite** — all pets, rooms and icons, drawn by me
* **[pixel-up](https://github.com/achoannie/pixel-up)** — my own Rust CLI (I built during autumn break) that crops and enlarges the pixel-art sprites without blurring or breaking the original quality

Runs as a **PWA** (web) and on **iOS / Android** from one codebase.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Art & sprites

All the art is hand-drawn pixel art (pets, rooms, icons, notice window). The UI is designed in Figma on a mint polka-dot background, with one shared palette (`palette` in `src/theme/theme.ts`) so every screen matches. The full art process (canvas sizes, room GIFs, export script) lives in its own page so this README can stay about the app:

**→ [ART.md: Art & sprites process](ART.md)**

<p align="right">(<a href="#readme-top">back to top</a>)</p>


<!-- GETTING STARTED -->
## Getting Started

### Prerequisites

* [Node.js](https://nodejs.org/) (LTS)
* npm
  ```sh
  npm install npm@latest -g
  ```
* Optional: Android Studio (Android emulator), Xcode (iOS simulator, macOS only) or the Expo Go app on your phone
* A free [Supabase](https://supabase.com) project (for real accounts)

### Installation

1. Clone the repo
   ```sh
   git clone https://github.com/achoannie/ratito-pomodoro-app.git
   cd ratito-pomodoro-app
   ```
2. Install packages
   ```sh
   npm install
   ```
3. Create a `.env` file in the project root with your Supabase keys
   (*Project Settings → API* in the Supabase dashboard)
   ```sh
   EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```
4. In Supabase, go to *Authentication → Sign In / Providers → Email* and turn off **Confirm email** (for easy testing)
5. Create the database tables: in Supabase open *SQL Editor*, paste every file from
   `supabase/migrations/` (oldest first) and press **Run**
6. Start the app
   ```sh
   npx expo start
   ```
   Press `w` for web, `a` for Android, `i` for iOS.
7. Run the unit tests (reward rules)
   ```sh
   npm test
   ```

### Testing

| Kind | What it checks | How to run |
|---|---|---|
| **Unit** (`src/**/*.test.ts`) | reward rules: streak, hearts, sulk, day key | `npm test` |
| **E2E** (`cypress/e2e/`) | login, a full focus session (settings, focus, pause, give up, notice), choosing a companion, Settings (edit name, theme, sound) | see below |

**E2E tests (Cypress)**, in two terminals:
```sh
npx expo start --web       
npm run e2e                 # runs every test or npx cypress open
```
The first time, Cypress may ask to download its app: run `npx cypress install`.
The login tests use the demo account from [Usage](#usage), so they need internet; the other tests use the dev "skip login" button.

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- USAGE -->
## Usage

1. **Splash** — tap anywhere to begin.
2. **Register or log in** with email (no need to verify) and password.
  Log in with:
    - **Name:** `dedemomo` (you wouldn't need it to log in)
    - **Email:** `demo@ratito.app`
    - **Password:** `i-love-pompompurin`
    - *Running in dev mode (`npx expo start`)? There's also a "Skip login" button on the login screen, just in case...*
3. **Home** — **tap the room** to choose your companion. **Tap the timer** to open *Timer setting* and pick a mode: **Timer** (scroll the ruler), **Stopwatch** or **Pomodoro** (focus, short break, long break, long break interval, *Ask before switch*). Press **Focus**, give your session a name (or keep *study*) and start.
4. While the timer runs, the menu is hidden and your pet reads in its room. **Pause** and it plays with its toys; then **Resume**, or **Give Up** (it asks first). In Pomodoro it naps during breaks.
5. **Finish** (or let the timer run out) and a notice pops up with your happy pet and what you earned. **Give up** and you get the sad-but-still-loving version, and one heart sulks (no guilt ♡).
6. Finished sessions of 5+ minutes grow your <img src="assets/icons/strawberry.png" height="16" alt="strawberry"> streak and your pet's <img src="assets/icons/heart_full.png" width="16" alt=""> Ratitude.
7. Open the menu (top left) to visit the other pages. In **Settings** you can change your name, the sound, focus reminders and the **colour theme** (mint polka, pink stars or night), the language (English or Nederlands), or log out.

### Data & sync
- Every finished or given-up session is saved in Supabase (`focus_sessions`).
- Your streak and Ratitude hearts are recalculated from those sessions, so they're the same on your phone and on the web, and they survive a reinstall.
- **Offline?** You still get your rewards right away. The session waits on the phone and uploads when you open the app again with internet.
- Row Level Security makes sure you can only see and add **your own** sessions.

### Native feature: notifications

Ratito uses **local notifications** (`expo-notifications`), a native phone feature:

- **While you focus:** a notification shows *"Focusing on study until 14:30"* with your companion, so you can see your session on the **lock screen** without opening the app. On Android it stays until the session ends.
- **When the time is up:** if the app is in the background, a notification pings you: *"Time's up! You did it"* (or *"Break is over"* in Pomodoro).
- Pausing, giving up or finishing removes them. While the app is open, the pet notice shows instead, so you never get both.
- You can turn them off in **Settings → notifications → Focus reminders**.
- They're local: no server, no push token.

**On the web (PWA):** the browser shows *"Time's up!"* when your timer ends while Ratito is open in a **background tab** (you switched to another tab or app). Clicking it brings Ratito back. A fully closed tab can't be reached without a push server, so that part is on the roadmap.

**How to test** (on a real phone with Expo Go, or a simulator):
1. Run `npx expo start` and open the app on your phone with Expo Go.
2. Log in, tap the timer, choose **Timer** and scroll the ruler to **5 minutes** (the shortest).
3. Press **Focus**, then **Save**. Allow notifications when the phone asks (only the first time).
4. Lock the phone: the lock screen shows *"Focusing on study until ..."*.
5. Wait for the time to run out: you get *"Time's up! You did it"*.
6. Unlock and open Ratito: the pet notice shows your reward.
7. Go to **Settings**, turn **Focus reminders** off, start again: no notifications.

If you said "Don't allow" by accident: phone **Settings → Expo Go → Notifications** → allow.

**How to test on the web:** open the live demo in Chrome, start a 5-minute timer, click **Allow** when the browser asks, then switch to another tab. When the time is up, a *"Time's up!"* notification appears; click it to jump back to Ratito. (Blocked by accident? Click the icon left of the address bar → Notifications → Allow.)

### Install the app on your phone

Ratito is a PWA, so you can install the live demo like a normal app, with its own icon and offline support. No app store needed.

**iPhone / iPad (Safari)**
1. Open [ratito-pomodoro-app.vercel.app](https://ratito-pomodoro-app.vercel.app) in **Safari**.
2. Tap the **Share** button (the square with an arrow pointing up).
3. Choose **Add to Home Screen**, then tap **Add**.

**Android (Chrome)**
1. Open [ratito-pomodoro-app.vercel.app](https://ratito-pomodoro-app.vercel.app) in **Chrome**.
2. Tap **Install** when Chrome offers it, or open the **⋮** menu (top right) and choose **Install app** / **Add to Home Screen**.
3. Follow the steps on screen.

Ratito now shows up on your home screen. Open it from there and log in with the demo account above.

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- ROADMAP -->
## Roadmap

**Phase 1 — PWA (first assignment)**
- [x] Splash screen with hand-drawn pets
- [x] Register, login and logout with Supabase Auth
- [x] Home screen: focus timer (start / pause / resume / give up)
- [x] Pixel pets with mood animations and a pet switcher
- [x] Strawberry counter and Ratitude hearts (UI)
- [x] Side menu with placeholder pages
- [x] Installable PWA (manifest, icons, offline)
- [x] quick login without registering for dev|tester|teacher in case supabase *pause*
- [x] Sounds effect for pomodoro activities: start, pause, finish, give up; and switch pet button on home page
- [x] Setting screen: see your account info (dummy avatar/account name & email, volume setting) and log out
- [x] Installable PWA (manifest, service worker, offline) — still wearing the starter's default icon, wupsi... (｡•́︿•̀｡) a Ratito icon is coming in phase 2

**Phase 2 — Final app (native iOS & Android)**
- [x] New home idea: front-facing sprites for notices, a top-down pixel room for the focus page
- [x] Michi's room drawn in Aseprite: one GIF per scene (see [ART.md](ART.md))
- [x] Perrito redesigned as a beagle, with a plant-filled room (pause + rest GIFs)
- [x] Happy sprites for Michi and Perrito + notice window art
- [x] Focus page shows the pet's room GIF (focus while running, pause otherwise)
- [x] app icon / logo
- [x] Figma design: timer card, give-up dialog, choose-your-companion, palette
- [x] Timer card from Figma: Timer (ruler), Stopwatch, Pomodoro (short + long breaks, interval, ask before switch)
- [x] Mint polka-dot home + one shared palette for every screen
- [x] Focus mode: menu hidden while the timer runs
- [x] Give-up dialog ("Give up this session?")
- [x] Rewards: <img src="assets/icons/strawberry.png" width="16" alt="strawberry"> streak, Ratitude hearts (15 min = 1 heart), sulk and empty hearts, saved on the phone
- [x] Tap the room to choose your companion
- [x] Pet notice: happy / sad sprite with random messages + what you earned
- [x] Perrito's focus GIF
- [-] Sad sprites for both pets, happy sprite for Perrito
- [x] Bottom sheets with little sounds: timer setting, session name, choose your companion
- [x] Pixel fonts for every text (Pixelify Sans, Rainyhearts, Pixelated Elegance, Kuchibue)
- [x] Hand-drawn PNG icons instead of text symbols
- [x] My signature at the bottom of the menu, linking to my GitHub
- [ ] Redesign sidebar
- [x] Settings from Figma: edit name, sound, notifications, colour themes (mint polka / pink stars / night)
- [x] Save streak, Ratitude and focus history in Supabase (RAT-02)
- [x] Dutch (Nederlands) next to English, chosen in Settings (RAT-06)
- [ ] Profile: stats of how long and on what you focused
- [ ] Friends: add friends and see who's focusing
- [ ] Notes: leave a friend a message, delivered after their session
- [x] End-to-end tests (Cypress)
- [ ] Improve the splash screen prev demo ver: consistent with the new look

**Later / arise ideas**
- [ ] Starter pet: after creating an account, adopt Michi *or* Perrito (the choose-your-companion screen); unlock the other one later
- [ ] Stopwatch: when countdown is up and user not responding -> auto counting the minus minutes
- when session done. put hurray sprite on notice.png
- [ ] Shop: skins and decor for strawberries
- [ ] Shelter: a cozy room with all your pets
- [ ] More pets (bird, hamster, fish) and seasonal skins
- [ ] Daily check-in rewards and gentle streaks
- [ ] Gacha for rare pets and outfits


<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- PROJECT STRUCTURE -->
## Project Structure

```
app/                  screens (Expo Router: every file is a page)
  splash.tsx          welcome screen
  login.tsx           login
  register.tsx        create an account
  (app)/              pages that need a logged-in user
    _layout.tsx       auth gate + menu button (hidden while focusing)
    index.tsx         Home: pet room + timer card
    settings.tsx      settings + log out
assets/
  pets/               front-facing pet sprites (notices, pet picker)
  rooms/<pet>/        one room GIF per scene (focus, pause, rest), 330×330
  notice/             notice window art
  icons/, fonts/, sounds/
src/
  components/         reusable UI (room scene, side menu, …)
    ratito/           Ratito UI: timer card, ruler, buttons, hearts, dialogs, pet picker
  rooms/rooms.ts      which room GIF each pet uses per scene
  timer/              the timer (all three modes) + time formatting
  state/              app state: auth, timer settings, streak + Ratitude, focus mode
  lib/supabase.ts     Supabase connection
  pets/               pet catalog (names + sprites) and notice messages
  services/           talks to Supabase (auth)
  theme/              palette, colors and fonts (by role: body, small, header, signature)
ART.md                how the art and sprites are made
```

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- CONTACT -->
## Contact

Annie — UCLL, Mobile Applications

Project Link: [ratito-pomodoro-app](https://github.com/achoannie/ratito-pomodoro-app)

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- ACKNOWLEDGMENTS -->
## Acknowledgments

* [UCLL Mobile Applications starter code](https://github.com/ucllmobileapplications/boilerplate) - **[Niels Jacobs](https://github.com/NielsJacobsDev)**
* GIF and assets: drawn by **[Annie](https://github.com/achoannie)** in Clip Studio Paint and [Aseprite](https://www.aseprite.org)
* Fonts: [Pixelify Sans](https://fonts.google.com/specimen/Pixelify+Sans), Rainyhearts, Pixelated Elegance and Kuchibue
* Inspiration: Forest, Focus Tree and cozy old-web pages like [cinni.net](https://cinni.net)
* [Best-README-Template](https://github.com/othneildrew/Best-README-Template)
* Sound Effect: 
  - make your own sound effect: [sfxr.me](https://sfxr.me/)
  - free bubble effects: [pixabay.com](https://pixabay.com/sound-effects/search/bubble/)
* [Some symbol effects inspo ✩₊˚୨☆( ◜⩊◝ )☆୧˚₊✩](https://kaomojis.jp)
* Notification Push:
  - [pwa-push-notifications](https://www.mobiloud.com/blog/pwa-push-notifications/)
  - [how-to-handle-web-push-notifications-in-websites-and-pwas](https://www.howtogeek.com/devops/how-to-handle-web-push-notifications-in-websites-and-pwas/)
  - [self-hosted-push-notifications](https://dev.to/bunty9/-self-hosted-push-notifications-part-4-3il2)


<p align="right">(<a href="#readme-top">back to top</a>)</p>



<div align="center">
  <a href="https://github.com/achoannie"><img src="assets/icons/signature.png" width="132" alt="made by achoannie"></a>
</div>



<!-- MARKDOWN LINKS & IMAGES -->
[Expo-badge]: https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white
[Expo-url]: https://expo.dev/
[Expo-doc]: https://docs.expo.dev
[ReactNative-badge]: https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[ReactNative-url]: https://reactnative.dev/
[TypeScript-badge]: https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white
[TypeScript-url]: https://www.typescriptlang.org/
[Supabase-badge]: https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white
[Supabase-url]: https://supabase.com/