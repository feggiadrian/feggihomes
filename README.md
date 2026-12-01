# Feggi Samson — Portfolio

A plain HTML, CSS and JavaScript portfolio. No build step needed.

## Run it in VS Code
1. Unzip the folder and open it in VS Code (File > Open Folder).
2. Install the "Live Server" extension.
3. Right-click `index.html` and choose "Open with Live Server".

## Files
- `index.html`  page content (hero, about, projects, services, contact)
- `css/style.css`  all styles; colors are variables at the top (`--red`, `--ink`, `--bg`)
- `js/main.js`  loading screen, theme toggle, scroll reveal, ripple click, project pages, page wipe, scroll bar

## Things to replace
- Email `hello@example.com` and the Behance / LinkedIn / Dribbble links (in `index.html`)
- Your photo: in `index.html`, replace `<span>FS</span>` inside `.ph` with `<img src="images/me.jpg" alt="Feggi">`
- Project text and tech tags: cards in `index.html`, case studies in the `P` object in `js/main.js`
- Project visuals: the drawn mockups are in the `M` object in `js/main.js`; swap them for `<img>` screenshots

## Loading screen
- Markup: `<div class="loader">` at the top of `index.html`; styles under `/* loading screen */` in `css/style.css`.
- Logic: first block in `js/main.js`. It tracks real page load (fonts + `window.load`), shows a percentage, then slides away and starts the hero animation.
- Change the minimum time with `MIN` (ms) and the max wait with `MAX` (ms) in that block.
- Skipped automatically for visitors who prefer reduced motion.
