# Build Notes

## Phase 0 — Inspection, Backup & Station Plan

### Note on `IMPLEMENTATION_PLAN.md`
- `IMPLEMENTATION_PLAN.md` was **not found** in the workspace (`PORTFOLIOS/`). Phase 0 tasks were executed directly from the user's instructions and the existing files (`PORTFOLIO_REPORT.md`, `README.md`, `index.html`).

### Files Changed / Created
- **Created:** `backup/index.html` (copy of original `index.html`, 155,259 bytes)
- **Created:** `backup/README.md` (copy of original `README.md`, 2,192 bytes)
- **Created:** `BUILD_NOTES.md` (this file)
- **Unchanged:** `index.html`, `README.md`, `PORTFOLIO_REPORT.md`
- **Git Status Confirmed:** `index.html` and `README.md` are cleanly committed on branch `main` (HEAD `3ee4991396277107e4499f58dcafa9cfa8bfb67d75bc7fa0`, synced with `origin/main`).

---

### Sections Found in `index.html` (In Order)
1. **Navigation (`<nav id="navbar">`):** Brand chip `SC`, `Subhadeep Chakraborty — Software Developer`, links (`About`, `Skills`, `Experience`, `Projects`, `Contact`), `#themeToggle`, `#navToggle`.
2. **Hero (`<section class="hero" id="home">`):**
   - Pill: `Open to internships & collaboration`
   - Title: `Building full-stack products with AI at the core.`
   - Lede: Computer Science undergraduate specializing in full-stack web development and applied generative AI (`1,000+` MongoDB listings, `<2s` crisis-alert pipeline)
   - Actions: `View Projects` (`#projects`), `Download Resume` (embedded Base64 PDF)
   - Stats: `9.75` CGPA / 10, `370+` LeetCode solved, `5` Hackathons, `7` Projects shipped
   - Profile Card: Embedded Base64 JPEG photo, `Subhadeep Chakraborty`, `B.Tech CSE & IT · Full-Stack & GenAI`, location (`Kharagpur, West Bengal, India`), email (`subadeep.c@gmail.com`), internship (`Web Development Intern, Prodigy InfoTech`), graduation (`Expected graduation: Aug 2028`)
3. **About (`<section id="about">`):**
   - Focus areas (`Full-Stack Development`, `Generative AI`, `DSA`)
   - Recognized at (`Tata InnoVent`, `Smart India Hackathon`, `Vive2Ship`, `HackOdisha 5.0`, `Dell FutureMinds AI`)
   - Bio paragraphs + 3 education entries (`B.Tech CSE & IT` at SOA ITER 9.75 CGPA, `Higher Secondary CBSE` at DAV Model School 90.6%, `Secondary ICSE` at Christopher Day School 94.6%)
4. **Skills (`<section id="skills">`):**
   - 5 categories: `Languages` (7), `Web Development` (8), `Databases & Cloud` (3), `AI & Automation` (4), `Tools & Concepts` (4)
5. **Experience (`<section id="experience">`):**
   - 10 timeline milestones (from `Web Development Intern` at Prodigy InfoTech, Jul 2026 — Present down to `Delta Full Stack Web Development` at Apna College)
   - 4-stat summary strip (`9.75` CGPA, `370+` LeetCode, `5` Hackathons, `7` Shipped projects)
6. **Projects (`<section id="projects">`):**
   - 7 project cards: `Life Saver AI` (Live), `TaskPilot AI` (Live), `FleetEdge-AI` (Live), `Juvo` (Prototype), `FaceCheck` (Live), `Airbnb Clone` (Prototype), `Spotify Clone` (Live)
7. **Contact (`<section id="contact">`):**
   - Email (`subadeep.c@gmail.com` + copy button), Phone (`(+91) 9641551912`), LinkedIn (`/subhadeep-chakraborty`), GitHub (`/Subhadeep-C2005`)
8. **Footer (`<footer>`):**
   - `© 2026 Subhadeep Chakraborty · Kharagpur, West Bengal` + `#toastMsg` (`Copied to clipboard`)

---

### Proposed Station Order (for Train Redesign)
1. **Station 1 — Home / Hero (`#home`):** Departure terminal — intro, headline, stats, profile card, and Download Resume CTA.
2. **Station 2 — About (`#about`):** Background, focus areas, hackathon recognition, and education.
3. **Station 3 — Skills (`#skills`):** Technical toolkit across 5 categories.
4. **Station 4 — Experience (`#experience`):** Internship, hackathon milestones, certifications, and stats strip.
5. **Station 5 — Projects (`#projects`):** Selected work (7 project cards).
6. **Station 6 — Contact (`#contact`):** Final terminus — email, phone, LinkedIn, GitHub.

### Embedded Base64 Assets to Extract in Phase 1
1. **Resume PDF (`index.html` line 357):** `data:application/pdf;base64,...` (`56,812`-char line, download filename `Subhadeep_Chakraborty_-_Resume.pdf`) → extract to `assets/Subhadeep_Chakraborty_-_Resume.pdf` (or root `Subhadeep_Chakraborty_-_Resume.pdf` to match `README.md`).
2. **Profile Photo (`index.html` line 369):** `data:image/jpeg;base64,...` (`alt="Subhadeep Chakraborty"`) → extract to `assets/profile.jpg`.

---

### Testing Status (Phase 0)
- **What was tested:**
  - Git repository status and commit history (`git status`, `git log -n 3 --stat`) — passed.
  - Backup copy of `index.html` and `README.md` into `backup/` — passed (file sizes verified: `155,259` and `2,192` bytes).
- **What failed:**
  - `read_file` on `IMPLEMENTATION_PLAN.md` — file does not exist in `PORTFOLIOS/`.
- **What was not tested:**
  - Live browser rendering, console errors, interactive JS, and responsive viewports — not tested (Phase 0 is inspection/backup only; also Chrome DevTools remote debugging was unavailable in the prior audit).
## Phase 1 — Asset Extraction, File Split & Bug Fixes

### Files Changed / Created
- **Created:** `assets/Subhadeep_Chakraborty_-_Resume.pdf` (`42,507` bytes, `%PDF` header verified)
- **Created:** `assets/profile.jpg` (`41,007` bytes, `FF-D8-FF` JPEG header verified)
- **Created:** `css/style.css` (`15,027` bytes — extracted from `index.html`, plus `.contact-link` flex rule so `#copyEmailBtn` sits outside `<a>`)
- **Created:** `css/train.css` (`62` bytes — placeholder stylesheet linked in `index.html`)
- **Created:** `js/main.js` (`2,111` bytes — extracted from `index.html`, added `localStorage` theme persistence under key `portfolio-theme` and `#copyEmailBtn` click listener)
- **Created:** `js/train.js` (`70` bytes — placeholder script linked in `index.html`)
- **Modified:** `index.html` (`27,040` bytes — removed inline `<style>`, `<script>`, and Base64 strings; linked `css/style.css`, `css/train.css`, `js/main.js`, `js/train.js`, `assets/profile.jpg`, and `assets/Subhadeep_Chakraborty_-_Resume.pdf`; moved `<button class="copy-btn" id="copyEmailBtn">` outside `<a class="contact-link">`)
- **Modified:** `README.md` (updated folder structure, fixed `git clone` code block, removed dead `LICENSE` and root PDF references)

### Pending User Input
- **License selection:** No license was chosen yet (`LICENSE` file is still absent).
- **Airbnb Clone repository URL:** Currently still points to `https://github.com/Subhadeep-C2005` (profile URL) pending the real repository URL.

### Testing Status (Phase 1)
- **What was tested:**
  - Base64 extraction & file headers: `assets/Subhadeep_Chakraborty_-_Resume.pdf` (`%PDF`, `42,507` bytes) and `assets/profile.jpg` (`FF-D8-FF`, `41,007` bytes) — passed.
  - JavaScript syntax check: `node --check js/main.js` and `node --check js/train.js` — passed (exit code `0`).
  - Local HTTP serving (`python -m http.server 8765 --bind 127.0.0.1`): all 7 files (`index.html`, `css/style.css`, `css/train.css`, `js/main.js`, `js/train.js`, `assets/profile.jpg`, `assets/Subhadeep_Chakraborty_-_Resume.pdf`) returned HTTP `200` with matching byte lengths — passed.
- **What failed:**
  - Automated Chrome DevTools check: failed to connect (`ENOENT` on `C:\Users\subad\AppData\Local\Google\Chrome\User Data\DevToolsActivePort` — Chrome remote debugging not enabled).
- **What was not tested:**
  - Live Chrome rendering, browser console error check, `localStorage` theme persistence across reload, `#copyEmailBtn` clipboard + toast behavior, and resume download behavior in Chrome — not tested due to Chrome DevTools connection failure above.

---

## Phase 2 — Stations, Route Map, Control Bar & Quick View

### Files Changed / Created
- **Modified:** `index.html` (`30,948` bytes)
  - Added `#railHud` containing `.route-map` (`01 Home` → `06 Contact`) and `.train-controls` (`#stationReadout`, `#prevStationBtn`, `#nextStationBtn`, disabled Phase 3 placeholders `#startEngineBtn` / `#stopEngineBtn`, and `#quickViewBtn`).
  - Marked all 6 sections as `.station` (`data-station="home|about|skills|experience|projects|contact"`) and added a `.station-signboard` to each section.
- **Modified:** `css/train.css` (`4,567` bytes)
  - Styled `.rail-hud`, `.route-map` (6-stop horizontal rail on desktop, responsive grid on tablet/mobile), `.train-controls`, `.station-signboard`, Station Mode (`body:not(.quick-view) .station`), and Quick View mode (`body.quick-view`).
- **Modified:** `js/train.js` (`4,378` bytes)
  - Implemented station switching (`activateStation`), `Previous`/`Next` controls, route map click & active highlighting (`aria-current="step"`), `Quick View` toggle (`aria-pressed`), navbar/in-page `#hash` link interception, and `hashchange` + initial URL hash routing.
- **Unchanged:** `css/style.css`, `js/main.js`, `assets/*`, `README.md`, `backup/*`.

### Testing Status (Phase 2)
- **What was tested:**
  - JavaScript syntax check (`node --check js/main.js`, `node --check js/train.js`) — passed (exit code `0`).
  - Local HTTP serving (`python -m http.server 8766 --bind 127.0.0.1`): `index.html`, `css/style.css`, `css/train.css`, `js/main.js`, and `js/train.js` all returned HTTP `200` — passed.
  - Chrome remote debugging availability (`Test-Path "$env:LOCALAPPDATA\Google\Chrome\User Data\DevToolsActivePort"`) — returned `False`.
- **What failed:**
  - None in syntax/HTTP checks.
- **What was not tested:**
  - Live Chrome rendering, interactive clicking of route map / `Previous` / `Next` / `Quick View` / `#hash` links, and responsive layout in Chrome — not tested because Chrome remote debugging (`DevToolsActivePort`) is not enabled.

---

## Phase 3 — SVG Train, Railway Track & Engine State Machine

### Files Changed / Created
- **Modified:** `index.html` (`32,891` bytes)
  - Added `.rail-corridor` (`.rail-sleepers`, `.rail-line`, `#railProgress`, `#trainUnit` with inline SVG locomotive + coach) inside `.route-map`.
  - Added `.dwell-bar` (`#dwellProgress`) above `.train-controls`.
  - Enabled `#startEngineBtn` (`Start Engine`) and `#stopEngineBtn` (`Stop Engine`), and added `#restartTourBtn` (`Restart Tour`, `hidden` until tour completes at Station 6).
- **Modified:** `css/train.css` (`7,159` bytes)
  - Styled `.rail-corridor`, `.rail-sleepers`, `.rail-line`, `.rail-progress`, `.train-unit` (`translate3d` GPU-composited `1500ms` transition), SVG train colors matching light/dark CSS variables, `data-state="stopped|moving|waiting"` headlight & subtle bob animation, `.dwell-bar` / `.dwell-progress`, and `.ctrl-engine-start`, `.ctrl-engine-stop`, `.ctrl-restart` buttons.
- **Modified:** `js/train.js` (`12,148` bytes)
  - Implemented explicit state machine (`stopped`, `moving`, `waiting`), `1500ms` smooth track travel (`0ms` under `prefers-reduced-motion`), `5000ms` tour station dwell with progress bar, ride-lock guard against double/rapid clicks, `Start Engine` tour, `Stop Engine` (finishes current `1500ms` ride if `moving` before stopping), manual travel pausing any active tour, `Restart Tour` at Station 6 returning to Station 1, Quick View pausing any running tour, and responsive `resize` track realignment.
- **Unchanged:** `css/style.css`, `js/main.js`, `assets/*`, `README.md`, `backup/*`.

### Testing Status (Phase 3)
- **What was tested:**
  - JavaScript syntax check (`node --check js/main.js`, `node --check js/train.js`) — passed (exit code `0`).
  - Local HTTP serving (`python -m http.server 8767 --bind 127.0.0.1`): `index.html`, `css/style.css`, `css/train.css`, `js/main.js`, and `js/train.js` all returned HTTP `200` — passed.
  - Chrome remote debugging availability (`Test-Path "$env:LOCALAPPDATA\Google\Chrome\User Data\DevToolsActivePort"`) — returned `False`.
- **What failed:**
  - None in syntax/HTTP checks.
- **What was not tested:**
  - Live Chrome rendering of the SVG train & track, `1500ms` animation, `5000ms` dwell tour, `Stop Engine` mid-ride completion, `Restart Tour`, and `Quick View` interaction — not tested because Chrome remote debugging (`DevToolsActivePort`) is not enabled.

---

## Phase 4 — Mobile Vertical Track, Accessibility & Reduced Motion

### Files Changed / Created
- **Modified:** `index.html` (`32,996` bytes)
  - Added `aria-expanded="false"` and `aria-controls="navLinks"` to `#navToggle`.
  - Added `aria-current="step"` to Station 01 route stop in initial markup.
  - Added `aria-live="polite"` and `aria-atomic="true"` to `#stationReadout`.
- **Modified:** `css/train.css` (`9,483` bytes)
  - Added `overflow-x: clip` on `html`, `body`, and `.hero` to prevent horizontal scrolling at `360px`, `768px`, and `1440px`.
  - Added visible `:focus-visible` outlines (`2px solid var(--accent)`, `outline-offset: 2px`) on links and buttons.
  - Enforced `>= 44px` touch targets on `.ctrl-btn`, `.route-stop`, `.icon-btn`, `.nav-toggle`, `.copy-btn`, and `.station-readout`.
  - Added `@media (max-width: 640px)` vertical railway track and vertical `.route-stations` layout with `.train-unit` rotated `90deg` moving vertically along `Y`.
  - Added `@media (prefers-reduced-motion: reduce)` rules disabling `.train-unit`, `.rail-progress`, `.dwell-progress` transitions and `.train-svg` bob animation.
- **Modified:** `js/main.js` (`2,257` bytes)
  - Updated `#navToggle` and nav link click handlers to keep `aria-expanded` in sync.
- **Modified:** `js/train.js` (`13,917` bytes)
  - Updated `getStationOffset()` and `positionTrain()` to support vertical Y-axis positioning (`translate3d(0, Ypx, 0) rotate(90deg)`) on `<= 640px` viewports and horizontal X-axis positioning above `640px`.
  - Added `keydown` arrow-key shortcuts (`ArrowLeft`/`ArrowUp` for Previous, `ArrowRight`/`ArrowDown` for Next) guarded against `input`/`textarea`/`select`/`contentEditable` and disabled in `Quick View` so normal scrolling is preserved.
- **Unchanged:** `css/style.css`, `assets/*`, `README.md`, `backup/*`.

### Testing Status (Phase 4)
- **What was tested:**
  - JavaScript syntax check (`node --check js/main.js`, `node --check js/train.js`) — passed (exit code `0`).
  - Local HTTP serving (`python -m http.server 8768 --bind 127.0.0.1`): `index.html`, `css/style.css`, `css/train.css`, `js/main.js`, and `js/train.js` all returned HTTP `200` — passed.
  - Chrome remote debugging availability (`Test-Path "$env:LOCALAPPDATA\Google\Chrome\User Data\DevToolsActivePort"`) — returned `False`.
- **What failed:**
  - None in syntax/HTTP checks.
- **What was not tested:**
  - Live Chrome rendering and overflow checks at `360px`, `768px`, and `1440px` widths, keyboard Tab/Arrow navigation in browser, and `prefers-reduced-motion: reduce` emulation in Chrome — not tested because Chrome remote debugging (`DevToolsActivePort`) is not enabled.

---

## Phase 5 — Visual Polish, Web Audio Sound, SEO & Final Audit

### Files Changed / Created
- **Modified:** `index.html` (`34,868` bytes)
  - Added `<meta name="description">`, Open Graph (`og:title`, `og:description`, `og:type`, `og:image`), and Twitter Card (`twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`) tags.
  - Added locomotive chimney, wheel spoke `<g class="train-wheel-group">` elements, and `.smoke-stack` (`.smoke-puff.p1..p3`) inside `#trainUnit`.
  - Added `#soundToggleBtn` (`Sound: Off`, `aria-pressed="false"`) in `.train-controls`.
- **Modified:** `css/train.css` (`11,030` bytes)
  - Added spinning wheel animation (`wheel-spin`), chimney smoke puff animation (`smoke-rise`), station arrival signboard highlight/pulse (`.station-signboard.is-arriving`), `.ctrl-sound[aria-pressed="true"]` active style, and `prefers-reduced-motion` overrides disabling wheel spin, smoke, and arrival animations.
- **Modified:** `js/train.js` (`17,239` bytes)
  - Added Web Audio API synthesized rail chug (`playChugPulse`, `startEngineSound`, `stopEngineSound`), gentle two-tone arrival chime (`playArrivalChime`), `#soundToggleBtn` (`Sound: Off` by default), and `triggerArrivalEffect()` on station arrival.
- **Unchanged:** `css/style.css`, `js/main.js`, `assets/*`, `README.md`, `backup/*`.

### Testing Status (Phase 5)
- **What was tested:**
  - JavaScript syntax check (`node --check js/main.js`, `node --check js/train.js`) — passed (exit code `0`).
  - Internal link, hash target, and local asset audit on `index.html` (`0` broken local/hash references) — passed.
  - Local HTTP serving (`python -m http.server 8769 --bind 127.0.0.1`): all 7 files (`index.html`, `css/style.css`, `css/train.css`, `js/main.js`, `js/train.js`, `assets/profile.jpg`, `assets/Subhadeep_Chakraborty_-_Resume.pdf`) returned HTTP `200` — passed.
  - Chrome remote debugging availability (`Test-Path "$env:LOCALAPPDATA\Google\Chrome\User Data\DevToolsActivePort"`) — returned `False`.
- **What failed:**
  - None in syntax, link audit, or HTTP checks.
- **What was not tested:**
  - Live Chrome rendering, wheel/smoke/arrival animations, Web Audio API sound playback, external URL reachability (`vercel.app`, `github.com`, `linkedin.com`), and responsive layout in Chrome — not tested because Chrome remote debugging (`DevToolsActivePort`) is not enabled.

### Final Publish Readiness
- **Code & Assets:** Ready for static hosting (Vercel / GitHub Pages) with zero build steps and zero broken local/hash references.
- **Pending User Items (unchanged from Phase 1):**
  1. Choose and add a `LICENSE` file if desired.
  2. Replace the generic `https://github.com/Subhadeep-C2005` link on the `Airbnb Clone` card with the specific repository URL when ready.
  3. Optionally run a quick manual smoke test in Chrome (including Sound toggle, Start/Stop Engine, Quick View, and 360px/768px/1440px widths) before pushing to `origin/main`.

---

## Railway & Station Platform Visual Redesign

### What Was Fixed / Upgraded
- **Full-Width Visual Railway Scene (`index.html`, `css/train.css`):**
  - Replaced the small `36px`-tall clipped corridor with `.railway-stage` (`min-height: 220px` on desktop, sky-to-horizon gradient adapting to light/dark themes) and `.rail-corridor` (`height: 92px`, `overflow: visible`) so the train and smoke puffs are never clipped.
  - Added `.rail-ballast` (gravel bed), `.rail-sleepers` (wooden ties), `.rail-line` (metallic rail), and `.rail-progress` (accent progress rail).
  - Upgraded `#trainUnit` to a `160px × 58px` high-contrast locomotive + passenger coach SVG with glowing headlight beam, chimney, 5 large spinning spoked wheels (`r="6"`) sitting directly on the rails, and larger smoke puffs.
  - Upgraded the 6 `.route-stop` items into mini-station platforms (`.mini-station`) with canopies, safety-striped decks, and live signal lamps (green when active, amber when waiting, red when inactive).
- **Station Platform View for Content Sections (`index.html`, `css/train.css`, `js/train.js`):**
  - Framed each `.station` section as a railway platform with top/bottom `#f59e0b` safety stripes and a classic yellow-and-black railway station signboard (`PLATFORM 01 — Home Terminal` through `PLATFORM 06 — Contact Terminus`) with live `[data-platform-status]` badge (`ARRIVED` / `BOARDING` / `DEPARTING`).
- **Mobile Vertical Track & Controls (`css/train.css`, `js/train.js`):**
  - Updated `<= 640px` vertical corridor (`width: 68px`, `min-height: 330px`) with vertical ballast, sleepers, rail, and `rotate(90deg) scale(0.65)` train positioning.
  - Kept all controls (`Start Engine`, `Stop Engine`, `Previous`, `Next`, `Restart Tour`, `Quick View`, `Sound: Off/On`), keyboard arrows, `prefers-reduced-motion`, theme persistence, copy button, and resume download intact.

### Testing Status (Visual Redesign)
- **What was tested:**
  - JavaScript syntax check (`node --check js/main.js`, `node --check js/train.js`) — passed (exit code `0`).
  - Local/hash link audit on `index.html` (`0` broken references) — passed.
  - Local HTTP serving (`python -m http.server 8770 --bind 127.0.0.1`): all 7 files returned HTTP `200` — passed.
- **What failed:**
  - None in syntax, link audit, or HTTP checks.
- **What was not tested:**
  - Live Chrome rendering of the `220px` railway stage, `160px` train SVG, mini-platforms, and yellow-and-black platform signboards — not tested (Chrome remote debugging not enabled).

---

## Circular Track Landing View & Platform Modal Redesign

### What Was Built
- **Full-Screen `100dvh` Circular Landing View (`index.html`, `css/train.css`):**
  - On load, only the circular railway scene is visible (all 6 portfolio sections are hidden inside `#portfolioMain` until opened in the pop-up modal or when **Quick View** is toggled ON).
  - Added a blueprint architectural grid + radial lighting background adapting to light/dark themes, a clean top bar (Brand, `Quick View`, `Sound: Off`, `Theme Toggle`), and a compact floating `.control-dock` at the bottom (`Previous`, `Start Engine`, `Stop Engine`, `Next`, `Restart`).
- **Circular Track & "Subhadeep Chakraborty Express" (`index.html`, `css/train.css`, `js/train.js`):**
  - Centered SVG circular railway (`viewBox="0 0 600 600"`) with ballast ring, wooden sleepers, dual steel rails, and active `#railArc` progress ring.
  - Placed 6 clickable mini-platforms evenly around the clock face (`01 Home` at 12 o'clock through `06 Contact` at 10 o'clock) with signal lamps and `"Click to open"` affordances.
  - Added the center `.express-hub` with the **"Subhadeep Chakraborty Express"** title, live status readout (`#stationReadout`), dwell bar, and `Open Platform` button.
  - Animated `#trainUnit` along the exact circular arc via `requestAnimationFrame` (`~1500ms` per move, rotating tangent to the curve `angle + 90deg`) with spinning wheels, smoke puffs, optional Web Audio sound, `stopped`/`moving`/`waiting` state machine, mid-ride `Stop Engine` completion, and `prefers-reduced-motion: reduce` support.
- **Platform Pop-Up Modal (`index.html`, `css/train.css`, `js/train.js`):**
  - Clicking any platform moves the train to that station (or opens immediately if already parked there) and displays the section in a centered, dimmed+blurred modal with a railway-station header and `×` Close button (also closeable via `Escape` or backdrop click).
  - Preserved all portfolio content, `assets/profile.jpg`, `assets/Subhadeep_Chakraborty_-_Resume.pdf`, `#copyEmailBtn`, and `Quick View` full-page scrolling mode.

### Testing Status (Circular Redesign)
- **What was tested:**
  - JavaScript syntax check (`node --check js/main.js`, `node --check js/train.js`) — passed (exit code `0`).
  - Local/hash link audit on `index.html` (`0` broken local/hash references) — passed.
  - Local HTTP serving (`python -m http.server 8771 --bind 127.0.0.1`): all 7 files (`index.html`, `css/style.css`, `css/train.css`, `js/main.js`, `js/train.js`, `assets/profile.jpg`, `assets/Subhadeep_Chakraborty_-_Resume.pdf`) returned HTTP `200` — passed.
- **What failed:**
  - None in syntax, link audit, or HTTP checks.
- **What was not tested:**
  - Live Chrome rendering at `360px`, `768px`, and `1440px`, circular arc animation, and modal scrolling in Chrome — not tested (Chrome remote debugging not enabled).

---

## Platform Overlap Fix & Dynamic Railway-Tech Background

### What Was Fixed
- **Root Cause of Overlapping Platform Cards (`index.html`, `css/train.css`):**
  - `.circle-stations` previously used a `<nav>` element, which matched the global `nav { position: fixed; top: 0; ... }` rule in `css/style.css` and pulled all 6 platform cards to the top of the viewport. Changed `<nav class="circle-stations">` to `<div class="circle-stations" role="navigation">`.
  - Updated `.circular-arena` to a centered square (`width: min(76vw, 68dvh, 620px); height: min(76vw, 68dvh, 620px);`) with SVG track radius `204` (`34%` of `600`) and placed the 6 compact platform cards (`padding: 8px 14px`) at `60°` intervals on the outer ring (`R = 47%`).
  - On `<= 640px` mobile screens, the 6 platform pills arrange in a clean `2 × 3` grid below the circular track with zero overlap or horizontal clipping.
- **Dynamic Railway-Tech Background (`index.html`, `css/train.css`, `js/train.js`):**
  - Added `<canvas id="bgCanvas">` (`position: fixed; inset: 0; z-index: 0; pointer-events: none;`) rendering a moving parallax blueprint grid, drifting railway light streaks, and pulsing signal nodes, adapting automatically to Light/Dark mode and pausing under `prefers-reduced-motion: reduce`.
  - Added shifting ambient radial gradients and glassmorphism (`backdrop-filter: blur(12px)`) on `#navbar`, `.express-hub`, `.route-stop`, and `.control-dock`.

### Testing Status
- **What was tested:**
  - `node --check js/main.js` and `node --check js/train.js` — passed (exit code `0`).
  - Local HTTP serving (`python -m http.server 8772 --bind 127.0.0.1`): all 7 files returned HTTP `200` — passed.
- **What was not tested:**
  - Live Chrome rendering at `360px`, `768px`, and `1440px` — not tested (Chrome remote debugging not enabled).

---

## Cinematic Welcome Intro Overlay (`#welcomeIntro`)

### What Was Added
- **Full-Screen Intro Overlay (`index.html`, `css/train.css`):**
  - Added `#welcomeIntro` (`position: fixed; inset: 0; z-index: 9999`) with `<video id="introVideo" autoplay muted playsinline>` pointing to `assets/intro.mp4` (`object-fit: cover`) and a dark cinematic gradient scrim.
  - Added `#introFallback` (built-in CSS/SVG animated railway-departure scene with blinking departure board lights, drifting speed lines, and gliding train silhouette) so the intro looks complete even if `assets/intro.mp4` is not present.
  - Added center content (`NOW BOARDING · PLATFORM 01`, `Welcome Aboard`, `Subhadeep Chakraborty Express — Software Developer · Full-Stack & AI`, `#boardExpressBtn` `Board the Express →`) and top-right `#skipIntroBtn` (`Skip Intro`, `>= 44px`).
- **Smart Playback & Session Logic (`js/train.js`):**
  - Auto-dismisses smoothly (fade + slight zoom-out `.is-leaving`) when `#introVideo` ends, or after `4.5s` when using the animated fallback.
  - Dismisses immediately on `Board the Express`, `Skip Intro`, `Enter`, or `Escape`.
  - Saves `introSeen = "1"` in `sessionStorage` so it plays once per browser session, and skips automatically on direct station hash links (e.g., `#projects`) or when `prefers-reduced-motion: reduce` is active.

### Testing Status
- **What was tested:**
  - `node --check js/main.js` and `node --check js/train.js` — passed (exit code `0`).
  - Local HTTP serving (`python -m http.server 8773 --bind 127.0.0.1`): all 7 files returned HTTP `200` — passed.
- **What was not tested:**
  - Live Chrome playback of `#welcomeIntro` (and `assets/intro.mp4` if added later) — not tested (Chrome remote debugging not enabled).

---

## Welcome Intro Video (`js/intro.js`) & Quick Contact Links

### What Was Updated
- **Intro Video Wiring (`js/intro.js`, `index.html`, `css/train.css`, `js/train.js`):**
  - Created `js/intro.js` loaded just before `</body>` in `index.html`, pointing `<video id="introVideo">` to `assets/welcome_video.mp4` (`6,143,864` bytes, left untouched).
  - Added `#introSoundBtn` (`Sound: Off` / `Sound: On`), `#skipIntroBtn` (`Skip intro`), `body.intro-active` scroll lock, `inert` background focus lock, `Tab` focus trap, `sessionStorage` (`introSeen = "1"`), `prefers-reduced-motion` skip, and immediate fallback to main UI on video error/play failure.
- **Intro Name & Contact Row (`index.html`, `css/train.css`):**
  - Replaced the intro subtitle with `Subhadeep Chakraborty` (`.intro-name`) and a sleek glassmorphic `.intro-contacts` row linking to Email (`mailto:subadeep.c@gmail.com`), LinkedIn (`https://linkedin.com/in/subhadeep-chakraborty-00a527356`), and GitHub (`https://github.com/Subhadeep-C2005`), with `>= 44px` tap targets and `:focus-visible` outlines.
  - Updated `js/intro.js` focus trap to include all focusable links and buttons inside `#welcomeIntro`.

### Testing Status
- **What was tested:**
  - `node --check js/main.js`, `node --check js/train.js`, `node --check js/intro.js` — passed (exit code `0`).
  - Local/hash link audit on `index.html` (`0` broken local/hash references) — passed.
- **What was not tested:**
  - Live Chrome rendering and video/contact-link interaction — not tested (Chrome remote debugging not enabled).

---

## Background Loop Video (`assets/background_loop.mp4`)

### What Was Added
- **Full-Screen Background Video (`index.html`, `css/train.css`):**
  - Added `<video id="bgVideo" class="bg-video" autoplay muted loop playsinline preload="auto" aria-hidden="true">` pointing to `assets/background_loop.mp4` (`1,301,976` bytes).
  - Styled as `position: fixed; inset: 0; width: 100%; height: 100%; object-fit: cover; pointer-events: none; z-index: 0;` with `opacity: 0.18` in light mode and `opacity: 0.30` in dark mode.
- **Intro Pause & Reduced-Motion Still Frame (`js/intro.js`, `js/train.js`):**
  - Pauses `#bgVideo` while `#welcomeIntro` is playing and resumes it once the intro closes (when reduced motion is not active).
  - Pauses `#bgVideo` on `loadeddata` / load when `prefers-reduced-motion: reduce` is enabled so a still frame is shown.

### Testing Status
- **What was tested:**
  - `node --check js/main.js`, `node --check js/train.js`, `node --check js/intro.js` — passed (exit code `0`).
  - Local HTTP serving (`127.0.0.1:8775`) `HEAD` checks returned HTTP `200` for `index.html`, `css/train.css`, `js/train.js`, `js/intro.js`, and `assets/background_loop.mp4` (`1,301,976` bytes) — passed.
- **What was not tested:**
  - Live Chrome playback, opacity contrast on desktop/mobile, and `prefers-reduced-motion` still frame in Chrome — not tested (Chrome remote debugging not enabled).

---

## Priority 1 UI Enhancements ("Fix First")

> **Note:** `UI_ENHANCEMENTS.md` was not found in `PORTFOLIOS/`, so Priority 1 was implemented directly from the user's Priority 1 specification.

### Files Changed
- **`index.html` (`41,089` bytes):**
  - Replaced side-view train SVG with a sleek top-down (bird's-eye view) 2-car train (`92px × 28px`, `viewBox="0 0 110 34"`) with twin front headlights, roof vents, gangway coupler, and zero side wheels.
  - Updated circular SVG track radius to `186` (`31%` of `600`) so there is a wide, uniform gap to both the center hub and outer station signs.
- **`css/train.css` (`20,975` bytes):**
  - Sized `.circular-arena` dynamically (`min(74vw, calc(100dvh - 170px), 600px)`) so the loop, all 6 signs, center hub, and bottom dock fit cleanly without clipping.
  - Placed all 6 `.station-node` pills at uniform `R = 46%` outside the track (`60°` intervals) with compact `7px 12px` padding.
  - Converted `#portfolioMain` / `.modal-shell` into a slide-over right side panel (`width: min(640px, 100vw)`, `100dvh`) with `×` Close button, backdrop click, and `Escape` close.
  - Styled `#restartTourBtn` as primary highlighted button (`--accent`).
- **`js/train.js` (`23,270` bytes):**
  - Updated `TRACK_RADIUS_SVG = 186` and `TRACK_CIRCUMFERENCE = 2 * Math.PI * 186`.
  - Opened the slide-over side panel on arrival (`travelToStation`) and automatically paused any active tour while the side panel is open.
  - At Station 6 (`Contact`), hid/disabled `#startEngineBtn` and surfaced `#restartTourBtn` as the primary action.

### Testing Status (Priority 1)
- **What was tested:**
  - `node --check js/main.js`, `node --check js/train.js`, `node --check js/intro.js` — passed (exit code `0`).
  - Local HTTP serving (`127.0.0.1:8776`) `HEAD` checks returned HTTP `200` for all 10 project files/assets — passed.
- **What failed:**
  - `read_file` on `UI_ENHANCEMENTS.md` — file not found in `PORTFOLIOS/`.
- **What was not tested:**
  - Live Chrome rendering of the top-down train, uniform `R = 46%` station ring, slide-over side panel, and end-of-route `Restart` state — not tested (Chrome remote debugging not enabled).

---

## Priority 2 UI Enhancements ("Visual Polish")

### Files Changed
- **`index.html` (`40,342` bytes):**
  - Removed `<canvas id="bgCanvas">` and added `<div class="bg-scrim" aria-hidden="true"></div>` over `#bgVideo`.
  - Wrapped `#navLinks` and `#navToggle` inside `.nav-right` on the right side of `#navbar`.
  - Updated `#stationReadout` to two structured lines (`.readout-station` + `.readout-state`).
- **`css/train.css` (`20,893` bytes):**
  - Removed blueprint grid and ambient gradient animations; added theme-aware `.bg-scrim` (light frosted veil `rgba(247, 248, 251, 0.72)`, dark veil `rgba(11, 15, 26, 0.68)`).
  - Grouped right header controls in `.nav-right` with uniform `0.55rem` spacing and `44px` height.
  - Updated `.signal-lamp` inactive state to neutral grey (`#9ca3af` light / `#6b7280` dark, removing red) and active state to green (`#178a5a`).
  - Made `:disabled` buttons visually distinct (`var(--surface-2)` background, `var(--border)` border, `var(--muted)` text at `opacity: 1` for crisp readability).
  - Standardized all interactive buttons (`.ctrl-btn`, `.hub-open-btn`, `.icon-btn`, `.nav-toggle`, `.modal-close-btn`) with `--btn-radius: 10px`, `44px` height, and cohesive hover/active states.
- **`js/train.js` (`20,035` bytes):**
  - Removed the `#bgCanvas` animation loop.
  - Updated `#stationReadout` to display Line 1 (station name) and Line 2 (`Stopped at platform X of 6`, `Moving to platform Y of 6`, `Waiting at platform X of 6`).

### Testing Status (Priority 2)
- **What was tested:**
  - `node --check js/main.js`, `node --check js/train.js`, `node --check js/intro.js` — passed (exit code `0`).
  - Local HTTP serving (`127.0.0.1:8777`) `HEAD` checks returned HTTP `200` for all 10 files/assets — passed.
- **What failed:**
  - None.
- **What was not tested:**
  - Live Chrome visual inspection of the scrim, header grouping, 2-line readout, grey/green signals, and disabled button contrast — not tested (Chrome remote debugging not enabled).

---

## Priority 3 — Build-Ready Checks & Visual Tweaks

### Files Changed
- **`index.html` (`40,393` bytes):**
  - Updated all 6 station names across `.route-stop` pills, `.station-signboard` headers, and initial `#stationReadout` to: `Home Terminal`, `About Junction`, `Skills Depot`, `Experience Bay`, `Projects Hub`, and `Contact Terminus` (preserving `#home`–`#contact` hashes).
- **`css/train.css` (`21,701` bytes):**
  - Added `[hidden] { display: none !important; }` so `#restartTourBtn` stays hidden at Station 1 even with `.ctrl-btn { display: inline-flex; }`.
  - Tuned `.bg-scrim` to `rgba(247, 248, 251, 0.38)` (light) and `rgba(11, 15, 26, 0.45)` (dark), with `.bg-video` opacity `0.90` (light) / `0.85` (dark) so the background video is clearly visible while frosted glass cards (`rgba(..., 0.88)` + `blur(12px)`) keep all text readable.
  - Added `body.bg-video-fallback .bg-scrim` gradient fallback if `assets/background_loop.mp4` fails to load.
- **`js/train.js` (`20,618` bytes):**
  - Updated `STATIONS` labels/titles to the 6 realistic platform names.
  - Added `error` listener on `#bgVideo` and `<source>` to switch cleanly to `.bg-video-fallback`.

### Priority 3 Checklist & Testing Status
- **Verified in Code & CLI:**
  - `node --check js/main.js`, `node --check js/train.js`, `node --check js/intro.js` — passed (exit code `0`).
  - Local/hash link audit on `index.html`: `0` broken local/hash references — passed.
  - Local HTTP server (`127.0.0.1:8778`): all 10 files/assets (`index.html`, `css/style.css`, `css/train.css`, `js/main.js`, `js/train.js`, `js/intro.js`, `assets/profile.jpg`, `assets/Subhadeep_Chakraborty_-_Resume.pdf`, `assets/welcome_video.mp4`, `assets/background_loop.mp4`) returned HTTP `200` — passed.
  - `overflow-x: clip` present on `html`, `body`, `.hero`; `44px` touch targets and `:focus-visible` outlines present on all interactive controls; `prefers-reduced-motion: reduce` pauses `#bgVideo` and disables train animations — verified in CSS/JS.
- **Not Tested in Chrome:**
  - Live Chrome rendering at `360px`, `768px`, `1366px`, and `1920px` widths, video playback/fallback, and keyboard Tab walkthrough — not tested (Chrome remote debugging not enabled).

---

## Desktop Viewport Fit, 1.5x Train, Contrast & Theme Icon Polish

### Files Changed
- **`index.html` (`40,648` bytes):**
  - Added `.icon-sun` and `.icon-moon` SVGs inside `#themeToggle`.
  - Scaled `.train-svg` attributes to `width="138" height="42"` (`1.5×`).
- **`css/train.css` (`22,196` bytes):**
  - Added `height: 100dvh; overflow: hidden;` on desktop (`>= 641px`) for `body:not(.quick-view):not(.modal-open)`, tightened `.circular-landing` padding (`4.75rem 1rem 4.85rem`), and sized `.circular-arena` to `min(72vw, calc(100dvh - 188px), 580px)` so header, all 6 station signs, track, and controls fit in one desktop screen (`1920×910` and `1366×650`) with zero vertical scroll or clipping.
  - Scaled `.train-unit` to `138px × 42px` (`1.5×`), keeping a clear gap to `R = 46%` station pills and the `38%` (`max-width: 215px`) center hub.
  - Brightened dark-mode track (`#a17a58` sleepers, `#cbd5e1` rails, `#8ca3ff` arc) and softened light-mode background video (`.bg-video` opacity `0.45`, `.bg-scrim` `rgba(247, 248, 251, 0.52)`).
  - Added sun/moon visibility rules for `#themeToggle`.
- **`js/main.js` (`2,426` bytes):**
  - Updated `applyTheme()` to toggle `#themeToggle` `aria-label` between `"Switch to light mode"` and `"Switch to dark mode"`.

### Testing Status
- **What was tested:**
  - `node --check js/main.js`, `node --check js/train.js`, `node --check js/intro.js` — passed (exit code `0`).
  - Local HTTP serving (`127.0.0.1:8779`) `HEAD` checks returned HTTP `200` for `index.html`, `css/style.css`, `css/train.css`, `js/main.js`, `js/train.js`, `js/intro.js` — passed.
  - `DevToolsActivePort` check — `False` (Chrome remote debugging not enabled).
- **What could not be tested:**
  - Live Chrome rendering at `1920×910` and `1366×650` — not tested because Chrome remote debugging is not enabled.

---

## Welcome Intro — Explicit Dismissal Update

### Files Changed
- **`js/intro.js` (`4,995` bytes):**
  - Removed automatic dismissal on `introVideo` `'ended'` event; instead holds cleanly on the final frame and adds `.is-ready` to `#boardExpressBtn`.
  - Dismisses `#welcomeIntro` only when the user clicks `#boardExpressBtn`, clicks `#skipIntroBtn`, or presses `Escape` / `Enter` (when focus is not on a contact link or `#introSoundBtn`).
  - Kept `sessionStorage` (`introSeen = "1"`), direct `#hash` skipping, `prefers-reduced-motion` skipping, and `#introSoundBtn` working.
- **`css/train.css`:**
  - Added `.intro-cta-btn.is-ready` (`cta-pulse`) highlight animation (disabled under `prefers-reduced-motion: reduce`).

### Testing Status
- **What was tested:**
  - `node --check js/intro.js` — passed (exit code `0`).
- **What was not tested:**
  - Live Chrome playback of `assets/welcome_video.mp4` holding on the final frame — not tested (Chrome remote debugging not enabled).

---

## Welcome Intro — Zero Auto-Dismiss & Cache-Bust (`?v=2`)

### Files Changed
- **`js/intro.js` (`3,795` bytes):**
  - Removed all automatic dismissal paths: `ended` holds on the final frame and adds `.is-ready` to `#boardExpressBtn`; `error` and rejected `play()` keep `#welcomeIntro` visible; `prefers-reduced-motion: reduce` pauses `#introVideo` instead of skipping; `sessionStorage` skip removed so `#welcomeIntro` shows on every fresh load (unless a direct station hash like `#projects` is in the URL).
  - Dismisses only on clicking `#boardExpressBtn`, clicking `#skipIntroBtn`, or pressing `Escape` / `Enter` (when focus is not on a link or `#introSoundBtn`).
- **`index.html`:**
  - Updated script tag to `<script src="js/intro.js?v=2"></script>` for cache busting.

### Testing Status
- **What was tested:**
  - `node --check js/intro.js` — passed (exit code `0`).
- **What was not tested:**
  - Live Chrome playback and manual dismissal — not tested (Chrome remote debugging not enabled).

---

## Resume Content Sync, Solid Intro Badge & Light-Mode Opacity Polish

### Files Changed
- **`index.html` (`39,930` bytes):**
  - Updated Home Terminal & About Junction with CGPA `9.75/10 (through Semester 4)`, `435+` LeetCode problems, HackerRank Problem Solving 4-star badge, `40+` Codeforces problems, ITER / SOA summary, and Top 10 / 450+ SOA Ideathon 2026 placement.
  - Updated Skills Depot to 7 categories: `Languages`, `Frontend`, `Backend & APIs`, `Databases`, `Testing & DevOps`, `Data & ML`, and `Concepts`.
  - Updated Experience Bay with `Prodigy InfoTech — Web Development Intern (Jul 2026)`, SOA Ideathon 2026 (`Top 10 / 450+`), SIH 2025 (`Top 50`), HackOdisha 5.0, Vibe2Ship, competitive programming milestones, IBM, Infosys Springboard (4 AI certs), and Apna College coursework.
  - Updated Projects Hub to the 3 featured projects: **Avaran**, **FleetEdge AI**, and **Juvo**.
  - Verified all resume download links point to `assets/Subhadeep_Chakraborty_-_Resume.pdf` and Contact Terminus details match (`Kharagpur, West Bengal, India`, `+91 9641551912`, `subadeep.c@gmail.com`, LinkedIn, GitHub).
- **`css/train.css`:**
  - Updated `.intro-badge` (`NOW BOARDING · PLATFORM 01`) to a solid amber badge (`background: #f59e0b; color: #0f172a; font-weight: 700; border: none; border-radius: 6px; box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);`).
  - Increased light-mode `.bg-scrim` opacity to `0.58` (`rgba(247, 248, 251, 0.58)`) and light-mode card/hub/pill/dock surfaces to `rgba(255, 255, 255, 0.94)`.

### Testing Status
- **What was tested:**
  - `node --check js/main.js`, `node --check js/train.js`, `node --check js/intro.js` — passed (exit code `0`).
  - Local HTTP serving (`127.0.0.1:8782`) `HEAD` checks returned HTTP `200` for `index.html`, `css/style.css`, `css/train.css`, `js/main.js`, `js/train.js`, `js/intro.js`, and `assets/Subhadeep_Chakraborty_-_Resume.pdf` (`6,801` bytes, after renaming `assets/Subhadeep_Chakraborty_-_Resume.pdf.pdf` to remove the duplicate `.pdf` extension).
- **What was not tested:**
  - Live Chrome visual inspection of the updated resume content, solid amber `.intro-badge`, and light-mode scrim opacity — not tested (Chrome remote debugging not enabled).

---

## Train Ambient & Station Chime WAV Audio Integration

### Files Changed
- **`js/train.js`:**
  - Replaced Web Audio synthesis with `Audio` elements for `assets/train_ambient.wav` (`loop = true`, `volume = 0.25`) and `assets/station_chime.wav` (`volume = 0.35`, `currentTime = 0` on arrival).
  - Kept `Sound: Off` by default (`soundEnabled = false`); plays ambient loop while `moving` when Sound is On, pauses on stop/arrival, and immediately pauses both audio elements when toggled Off.
  - Wrapped `play()` calls in `safePlay()` catching Promise rejections silently to prevent console errors from autoplay restrictions.
- **`index.html`:**
  - Bumped script cache-buster to `js/train.js?v=5`.

### Testing Status
- **What was tested:**
  - `node --check js/train.js` — passed (exit code `0`).
  - Local HTTP serving (`127.0.0.1:8784`) `HEAD` checks returned HTTP `200` for `js/train.js`, `assets/train_ambient.wav`, and `assets/station_chime.wav`.
- **What was not tested:**
  - Live Chrome audio playback — not tested (Chrome remote debugging not enabled).

---

## Light-Mode Video Clarity, 3-Button Dock & Mobile Jury Responsiveness

### Files Changed
- **`index.html`:**
  - Removed `#stopEngineBtn` from `.control-dock` (leaving 3 clean buttons: `← Previous`, `Start Engine` / `Pause` / `Restart`, `Next →`).
  - Added `.header-quick-btn` class on `#quickViewBtn` (hidden on `<= 640px`) and added `#drawerQuickViewBtn` inside `#menuDrawer` for mobile access.
  - Bumped all CSS/JS cache-busters to `?v=5` (`css/style.css?v=5`, `css/train.css?v=5`, `js/main.js?v=5`, `js/train.js?v=5`, `js/intro.js?v=5`).
- **`css/train.css`:**
  - Set light-mode `.bg-video` opacity to `1` and `.bg-scrim` to `rgba(247, 248, 251, 0.22)` while keeping frosted glass cards at `rgba(255, 255, 255, 0.94)`.
  - Added full mobile responsiveness (`<= 640px`, `<= 420px`): single-row header, vertical express route with left rail line connecting all 6 full-width `>= 52px` station cards, `padding-bottom: 104px` clearance, full-screen `100vw × 100dvh` slide-over station sheet with sticky header & full-width action buttons, and sticky 3-button bottom dock with `env(safe-area-inset-bottom)`.
  - Tuned `#welcomeIntro` padding (`4.75rem 1.25rem 2rem`) and `clamp(1.55rem, 5.8vw, 3.3rem)` heading for `360px` screens.
- **`js/train.js`:**
  - Removed all `#stopEngineBtn` references and replaced `startEngine`/`stopEngine` with `startOrPauseEngine()` (toggling `Start Engine` ↔ `Pause` while moving/waiting, and switching to `Restart` at Station 6).
  - Synced `#drawerQuickViewBtn` with `#quickViewBtn`.

### Testing Status
- **What was tested:**
  - `node --check js/main.js`, `node --check js/train.js`, `node --check js/intro.js` — passed (exit code `0`).
  - Local HTTP serving (`127.0.0.1:8785`) `HEAD` checks returned HTTP `200` for all 12 project files and media assets — passed.
- **What was not tested:**
  - Live Chrome rendering across `360px`, `390px`, `412px`, `768px`, and `1366px` — not tested (Chrome remote debugging not enabled).

---

## Mobile Vertical Station List Fix (`<= 640px`, `?v=6`)

### Files Changed
- **`css/train.css`:**
  - Inside `@media (max-width: 640px)`, forced `.station-node` and `.route-stop` to `position: relative !important; left: auto !important; top: auto !important; right: auto !important; bottom: auto !important; transform: none !important; width: 100% !important; max-width: 100% !important; margin: 0 !important;` so desktop `.pos-0..pos-5` coordinates no longer push station cards off-screen.
  - Styled `.circle-stations` as a clean vertical column (`padding: 0 4px 110px 36px`) with the vertical rail at `left: 16px` and station dots aligned at `left: -26px`.
- **`js/train.js`:**
  - Added `syncMobileStationLayout()` checking `window.innerWidth <= 640` to clear inline positioning/transform styles on `.station-node`, `.route-stop`, and `#trainUnit` and skip circular coordinate placement on mobile (also triggered on `window.resize`).
- **`index.html`:**
  - Bumped `css/train.css?v=6` and `js/train.js?v=6`.

### Testing Status
- **What was tested:**
  - `node --check js/train.js` — passed (exit code `0`).
- **What was not tested:**
  - Live Chrome rendering at `<= 640px` — not tested (Chrome remote debugging not enabled).

---

## Mobile Vertical Railway Track & Gliding Train (`<= 640px`, `?v=7`)

### Files Changed
- **`index.html`:**
  - Added `#mobileTrain` (`22px × 48px` vertical top-down blue express train SVG) inside `.circle-stations`.
  - Bumped `css/train.css?v=7` and `js/train.js?v=7`.
- **`css/train.css`:**
  - Hidden `.mobile-train` on desktop (`> 640px`).
  - Inside `@media (max-width: 640px)`: replaced the thin left line with an `18px`-wide vertical railway track (`.circle-stations::before` with dual steel rails `#64748b`/`#94a3b8` and repeating horizontal sleepers), centered the green/grey station signal dots (`left: -25px`) on the track, added `padding-bottom: 120px` clearance, and styled `.mobile-train` with `transition: top 0.65s cubic-bezier(0.4, 0, 0.2, 1)` (disabled under `prefers-reduced-motion: reduce`).
- **`js/train.js`:**
  - Added `positionMobileTrain(index)` to align `#mobileTrain` vertically with the active `.station-node` on `showStation()`, initial load, and `window.resize`.

### Testing Status
- **What was tested:**
  - `node --check js/train.js` — passed (exit code `0`).
- **What was not tested:**
  - Live Chrome rendering of `#mobileTrain` gliding along the vertical track at `<= 640px` — not tested (Chrome remote debugging not enabled).

---

## Navbar Subtitle & Welcome Intro Tagline (`?v=8`)

### Files Changed
- **`index.html`:**
  - Updated top-left navbar subtitle from `Software Developer` to `Full-Stack & Applied AI`.
  - Added `<p class="intro-tagline">An interactive railway-themed portfolio</p>` below `#introHeading` inside `#welcomeIntro`.
  - Bumped `css/train.css?v=8`.
- **`css/train.css`:**
  - Added `.intro-tagline` (`font-size: 0.95rem; color: rgba(241, 245, 249, 0.85); margin-top: -0.35rem; line-height: 1.35;`).

---

## Background Readability Polish (`?v=9`)

### Files Changed
- **`css/train.css`:**
  - Lowered light-mode `.bg-video` opacity to `0.55` and set `.bg-scrim` to `rgba(247, 248, 251, 0.45)`.
  - Added high-opacity `body.quick-view .bg-scrim` (`rgba(248, 250, 252, 0.92)` in light mode, `rgba(11, 15, 26, 0.92)` in dark mode) and frosted card surface on `body.quick-view .about-copy` (`rgba(255, 255, 255, 0.88)` / `rgba(18, 23, 41, 0.88)` + `blur(10px)`).
- **`index.html`:**
  - Bumped `css/train.css?v=9`.

---

## Mobile Navbar Fix in Quick View Mode (`?v=10`)

### Files Changed
- **`css/style.css`:** Added `flex-shrink: 1; min-width: 0;` to `.nav-brand` so the brand text never pushes mobile header controls off-screen.
- **`css/train.css`:**
  - Inside `@media (max-width: 900px)`: hid `body.quick-view .quick-only` and `.header-quick-btn` (`display: none !important;`), kept `.nav-right .nav-links` inline for `Sound` and `Theme`, and truncated `.nav-brand .name`/`.role` cleanly.
  - Inside `@media (max-width: 640px)`: applied `padding: 10px 4vw;` to `#navbar` in both normal and Quick View modes and set `flex-shrink: 0;` on `.nav-right`.
  - Section links (`01`–`06`) and `Quick View: On / Off` (`#drawerQuickViewBtn`) remain accessible inside `#menuDrawer` (`☰`).
- **`index.html`:** Bumped `css/style.css?v=10` and `css/train.css?v=10`.

---

## Mobile Header Spacing, Quick View Top Gap & `profile.png` (`?v=11`)

### Files Changed
- **`index.html`:**
  - Updated `og:image`, `twitter:image`, and profile `<img>` to `assets/profile.png?v=11`.
  - Bumped `css/style.css?v=11` and `css/train.css?v=11`.
- **`css/style.css`:**
  - Updated `.profile-card .photo-wrap img` to `object-fit: cover; object-position: top center;`.
- **`css/train.css`:**
  - Inside `@media (max-width: 640px)`: added `gap: 8px` on `#navbar`, `flex: 1; min-width: 0; overflow: hidden;` on `.nav-brand`, ellipsis truncation on `.nav-brand .name`, and compact `#soundToggleBtn` (`padding: 0 10px; font-size: 0.75rem;` at `<= 480px`).
  - Reduced mobile Quick View top gap (`body.quick-view .portfolio-main { padding-top: 4.5rem; }`, `body.quick-view .hero.station { padding-top: 1.5rem; }`).
