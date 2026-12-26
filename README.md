# Personal Portfolio Website

A clean, responsive, and performance-optimized personal portfolio website to showcase my skills, projects, and milestones as a software developer.

🔗 **[View Live Site](https://portfolio-taupe-nine-72.vercel.app)**

## ✨ Features

* **Dark/Light Mode Toggle:** Seamless theme switching utilizing CSS variables (`:root` and `[data-theme="dark"]`), persisted in `localStorage`.
* **Fully Responsive:** Fluid typography and layout using CSS Grid and Flexbox to ensure the UI looks great on mobile, tablet, and desktop.
* **Zero Dependencies:** Built entirely with Vanilla HTML, CSS, and JavaScript for fast load times.
* **Interactive UI:** Includes scroll-reveal animations, a sticky navigation bar, and hover states for project cards.
* **One-Click Copy:** Built-in clipboard functionality for easy email contact.

## 🛠️ Tech Stack

* **Structure:** HTML5
* **Styling:** CSS3 (Custom Properties, Flexbox, Grid, Media Queries)
* **Interactivity:** Vanilla JavaScript (Intersection Observer API, DOM Manipulation)
* **Typography:** Google Fonts (Sora, Inter, JetBrains Mono)
* **Deployment:** Vercel

## 💻 Running Locally

Since this is a static website built with vanilla web technologies, running it locally requires no build step.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Subhadeep-C2005/portfolio.git
   ```
2. **Navigate to the project directory:**
   ```bash
   cd portfolio
   ```
3. **Open the site:**
   Serve the folder with a local static server (for example, VS Code "Live Server" or `python -m http.server`) and open it in your browser, or open `index.html` directly.

## 📁 File Structure

```text
.
├── index.html                                  # Main HTML markup and section structure
├── css/
│   ├── style.css                               # Theme variables, layout, and component styles
│   └── train.css                               # Placeholder stylesheet for upcoming train UI
├── js/
│   ├── main.js                                 # Scroll, mobile menu, theme toggle, clipboard, reveal
│   └── train.js                                # Placeholder script for upcoming train UI
├── assets/
│   ├── profile.jpg                             # Profile photo
│   └── Subhadeep_Chakraborty_-_Resume.pdf      # Downloadable resume PDF
├── backup/                                     # Original single-file backup
├── PORTFOLIO_REPORT.md                         # Portfolio audit report
└── BUILD_NOTES.md                              # Phase-by-phase build & test notes
```
