# Júlia Betancourt · Portfolio v2

Warm off-white editorial grid with fine dashed column lines, cobalt accent (#2747c9, the same as the CV), two typefaces only: Archivo for text and IBM Plex Mono for small labels. A short loading counter on arrival, a live Barcelona clock in the top bar, the projects as big pictures on the home page, and on About the path drawn as a ruler (one tick per month, a bar per stage). Small inline scripts, no dependencies.
## Build

```
npm run build      # or: node src/build.js
```

Writes the site to `dist/`. Open `dist/index.html` directly or upload `dist/` to any static host. The build lists every placeholder still open.

## Where things are

| To change | Edit |
|---|---|
| Name, headline, statement, about, services, path, contact | `content/site.js` |
| A project | `content/projects/<project>.js` (copy `_template.js` to add one) |
| The About me photo | `public/images/about/julia.jpg` (square), set in `content/site.js` → `about.photo` |
| A stage on the About ruler | `path` in `content/site.js`: `from`/`to` (year-month, `to: null` = still there), or `at` for a single point, and `lane` (study, intern, work) |
| Images | `public/images/<project-slug>/`, then set `src` in the project file |
| Look and layout | `src/styles.css` (colours and grid at the top) |
| Page structure | `src/build.js` |

Text in `[[double brackets]]` is a placeholder; it shows grey and dashed while `draft: true`. Approval reminders from each project show as a yellow "Draft note" only in draft mode. Before publishing set `draft: false` and clear the placeholders.
