# Subhadeep Chakraborty — Interactive Railway Portfolio ("Subhadeep Chakraborty Express")

A responsive, zero-dependency Full-Stack & Applied AI developer portfolio built with vanilla HTML5, CSS3, and JavaScript.

🔗 **[Live Demo](https://subhadeep-c2005.github.io/Portfolio/)**

## Key Features

- **Welcome Intro Screen:** Full-screen boarding overlay featuring an ambient welcome video (`assets/welcome_video.mp4`), `Sound: Off / On` toggle, quick contact links, and explicit `Board the Express →` / `Skip intro` controls.
- **Interactive 6-Station Circular Route (Desktop):**
  - `01 Home Terminal` · `02 About Junction` · `03 Skills Depot` · `04 Experience Bay` · `05 Projects Hub` · `06 Contact Terminus`
  - Top-down express train gliding smoothly along the circular track with slide-over station detail panels.
- **Mobile-First Vertical Railway Track (`<= 640px`):** Vertical railway track with a gliding train indicator, `44px+` touch targets, full-screen station sheets, and a sticky 3-button bottom dock.
- **Quick View & Controls:** One-click **Quick View** for fast full-page recruiter scanning, Light/Dark theme toggle (persisted in `localStorage`), optional train ambient & station chime audio (`Sound: Off` by default), keyboard navigation (`Tab`, `Arrow` keys, `Escape`), and `prefers-reduced-motion` support.
- **Featured Work & Resume:** Direct PDF resume download (`assets/Subhadeep_Chakraborty_-_Resume.pdf`) and featured projects including **Avaran**, **FleetEdge AI**, and **Juvo**.

## Project Structure

```text
.
├── index.html                                  # Main portfolio markup, intro, railway stage & station sections
├── css/
│   ├── style.css                               # Base theme variables, typography, and section layouts
│   └── train.css                               # Circular/vertical railway UI, intro overlay, modal & responsive styles
├── js/
│   ├── main.js                                 # Theme toggle (localStorage), scroll state, and clipboard copy
│   ├── train.js                                # Circular/vertical train animation, engine tour, modal & audio
│   └── intro.js                                # Welcome intro playback, sound toggle, and focus lock
├── assets/
│   ├── profile.png                             # Profile photo
│   ├── Subhadeep_Chakraborty_-_Resume.pdf      # Downloadable resume PDF
│   ├── welcome_video.mp4                       # Welcome intro video
│   ├── background_loop.mp4                     # Ambient background video loop
│   ├── train_ambient.wav                       # Engine ambient audio loop
│   └── station_chime.wav                       # Station arrival chime
├── README.md
└── BUILD_NOTES.md
```

## Run Locally

Serve the repository with any static HTTP server:

```bash
python -m http.server 8765
```

Then open `http://127.0.0.1:8765` in your browser.

## Contact

- **Email:** [subadeep.c@gmail.com](mailto:subadeep.c@gmail.com)
- **LinkedIn:** [linkedin.com/in/subhadeep-chakraborty-00a527356](https://linkedin.com/in/subhadeep-chakraborty-00a527356)
- **GitHub:** [github.com/Subhadeep-C2005](https://github.com/Subhadeep-C2005)
