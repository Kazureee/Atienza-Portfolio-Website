# Portfolio site

Plain HTML, CSS and JavaScript. No build step, no framework.

## Files
- `index.html` – headline, stats, skills, experience, education and contact details.
- `projects.js` – your projects and CV setting. Add or reorder work here only.
- `styles.css` – colors, fonts and type scale at the top under `:root`. Fonts: Barlow Condensed (display) and Plus Jakarta Sans (text). The site is dark only.
- `main.js` – builds the project cards, filters and detail window from `projects.js`, and runs the hero diagram.
- `_headers` – security headers for Netlify (blocks framing, limits what the page can load). Keep it in the main folder.
- `images/profile.jpg` – your portrait, shown in the hero and used for link previews.

## Project cards
Each project in `projects.js` becomes a card. The card preview is drawn from the project's `workflow` steps (written as `"App: what it does"`). A project with no steps shows its tools instead. Clicking a card opens the full breakdown.
The filter buttons are built from the tools you list. `featured: true` makes a project the wide card at the top.
Only use numbers you can back up.

## The hero diagram
It shows the 51-action to 6-action HubSpot rebuild. To change it, edit the `diagram` block in `index.html` and the `copy` text in `main.js`.

## Preview
Double-click `index.html`. It works without a server.

## Publish
- **Netlify:** drag this folder onto Netlify Drop.
- **GitHub Pages:** push the folder to a repository and enable Pages in its settings.

## Privacy
This site has no CV download on purpose: a PDF resume usually carries a phone number and other personal details. Share your CV directly with employers instead.
