# Portfolio

A static HTML/CSS/JS portfolio site. No build step — open `index.html` directly in a browser, or deploy as-is.

## Edit everything in one file

**`data/config.js`** is the only file you need to open for day-to-day changes. It has three parts:

- **`THEME`** — background/text/accent colors, fonts, and a handful of key text sizes (hero headline, section headings, card titles).
- **`SITE`** — your name, the home page headline, nav labels, the marquee words, the About page bio/skills/contact links, and the footer text.
- **`PROJECTS`** — one object per project (title, category, year, images, description). In this version there is no project grid: the home page is the title page, then every project follows one after another, in this array's order. Each project can be linked to directly as `index.html#<slug-in-lowercase-with-dashes>` (old `project.html?slug=...` links redirect there). The `layout`, `overviewLayout`, `overviewThumb*`, `cursorImage` and `cardAspect` fields belong to the old homepage and are ignored here.

Change a value, save the file, and refresh the browser tab — that's the whole loop. The HTML files (`index.html`, `about.html`, `project.html`) just contain empty containers that get filled in from `config.js` at load time; you shouldn't need to touch them.

## Adding a project

Open `data/config.js`, scroll to the `PROJECTS` array, and copy one of the existing objects:

```js
{
  slug: "my-project",              // used in the URL: project.html?slug=my-project
  title: "My Project",
  category: "Furniture Design",
  year: "2026",
  blurb: "One sentence, shown nowhere yet but handy for future use.",
  cover: "images/my-project/cover.jpg",
  gallery: [
    "images/my-project/01.jpg",
    "images/my-project/02.jpg"
  ],
  role: "Design & prototyping",
  tools: ["Rhino", "3D printing"],
  description: [
    "First paragraph...",
    "Second paragraph..."
  ]
}
```

Create a matching folder `images/my-project/` and drop your photos in it. Reorder or delete projects by reordering/deleting their objects in the array — the grid and the next-project links follow that order automatically.

## Replacing placeholder images

Every image in `images/<slug>/` right now is a generated placeholder (colour block + label) so the site isn't empty. Replace them with real photos:

- Keep roughly the same aspect ratio as the placeholder for the best crop (the grid and gallery use `object-fit: cover`, so exact dimensions don't matter much).
- Use `.jpg` for photos, `.png` only if you need transparency. Update the filenames in `config.js` to match.
- Aim for images under ~1–2MB each (export at ~2000px on the long edge) so the site stays fast with a lot of pictures.

## Changing fonts

`THEME.fonts` in `config.js` sets the font *names*, but the browser also needs to actually download the font. To swap a font:

1. Pick a font at [fonts.google.com](https://fonts.google.com) and copy its embed `<link>` tag.
2. Paste that tag in place of the existing Google Fonts `<link>` tags near the top of `<head>` in **all three** HTML files (`index.html`, `about.html`, `project.html`).
3. Update `THEME.fonts.display` (headlines) and/or `THEME.fonts.body` (everything else) in `config.js` to the new font's family name, keeping the fallback fonts after it.

## Previewing

Just open `index.html` in a browser (double-click it, or drag it into a tab). Everything — config, images, scripts — loads via relative paths, no local server required.

## Deploying

- **Netlify Drop** — go to [app.netlify.com/drop](https://app.netlify.com/drop) and drag the whole `portfolio` folder in. You get a live URL instantly, and can add a custom domain later.
- **GitHub Pages** — push this folder to a GitHub repo, then enable Pages in the repo settings (source: root of `main` branch).
- **Vercel** — `vercel` CLI or drag-and-drop import of the folder, similar to Netlify.

## How it fits together (only if you want to go deeper)

- `data/config.js` — all editable content and settings (see above).
- `js/theme.js` — reads `THEME` and applies it as CSS variables, loaded early in `<head>` so colors/fonts are correct on first paint.
- `js/site-render.js` — reads `SITE` and fills in the logo, nav, hero, marquee, about page, and footer on every page.
- `js/render.js` — reads `PROJECTS` and builds every project section on the home page, one after another.
- `js/main.js` — page-independent behaviour: custom cursor, scroll-reveal animations, the horizontal image drift on project pages.
- `css/style.css` — visual styling. The `:root` block at the top has fallback values matching `config.js`, used only if JavaScript fails to load.
- The custom cursor and hover-to-view effect are disabled automatically on touch devices.
