# Krasang Police Station Website

Static website for Krasang Police Station.

## Project layout

- HTML pages stay in the repository root so the current static routes and menu URLs remain unchanged.
- `assets/css/` contains the site stylesheet.
- `assets/js/` contains the site behavior and section page loader.
- `docs/` contains the current website content guide.

Content guide: [docs/krasang-police-content.md](docs/krasang-police-content.md).

Root-level `styles.css`, `script.js`, and `about-section-page.js` are small compatibility entry points for the existing HTML pages. Keep these files when updating the project structure.

## Run locally

From the repository root, run `python -m http.server 8000` and open `http://localhost:8000/`.
