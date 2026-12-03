// Applies THEME (from data/config.js) as CSS custom properties on the root
// element. Loaded in <head> before css/style.css so there's no flash of
// the old colors — inline styles set here win over the stylesheet's
// :root rule regardless of load order, but running first avoids a repaint.
(function () {
  const root = document.documentElement.style;
  const c = THEME.colors;
  const f = THEME.fonts;
  const s = THEME.sizes;

  root.setProperty("--bg", c.background);
  root.setProperty("--bg-soft", c.surface);
  root.setProperty("--fg", c.text);
  root.setProperty("--muted", c.muted);
  root.setProperty("--accent", c.accent);
  root.setProperty("--accent-2", c.accent2);
  root.setProperty("--line", c.line);

  root.setProperty("--font-display", f.display);
  root.setProperty("--font-heading", f.heading);
  root.setProperty("--font-card-title", f.cardTitle);
  root.setProperty("--font-body", f.body);
  root.setProperty("--font-mono", f.body);

  root.setProperty("--size-hero-title", s.heroTitle);
  root.setProperty("--size-section-heading", s.sectionHeading);
  root.setProperty("--size-page-title", s.pageTitle);
  root.setProperty("--size-card-title", s.cardTitle);
  root.setProperty("--size-lede", s.lede);
})();
