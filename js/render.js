// Builds every project, one after another, straight under the title page —
// all from the single PROJECTS array in data/config.js. Registered before
// main.js so its DOMContentLoaded handler runs first and main.js's
// scroll-reveal observer picks up the freshly inserted sections.

// A project's `cover` can point at a video file (.mp4/.webm/.mov/.m4v)
// instead of an image — it'll autoplay muted and loop in place.
function isVideo(src) {
  return /\.(mp4|webm|mov|m4v)$/i.test(src);
}
function coverMedia(src, alt, { controls = false, position = null, fit = null, zoom = null, rotate = null } = {}) {
  const styleParts = [];
  if (position) styleParts.push(`object-position:${position}`);
  if (fit) styleParts.push(`object-fit:${fit}`);
  if (zoom || rotate) {
    if (zoom) styleParts.push(`--cover-zoom:${zoom}`);
    if (rotate) styleParts.push(`--cover-rotate:${rotate}deg`);
    // Anchor the zoom/rotate to the same point as the crop position, so
    // shrinking (zoom < 1) pulls toward that point instead of always the
    // box center — otherwise `position` has no visible effect once zoomed.
    styleParts.push(`transform-origin:${position || "center"}`);
  }
  const style = styleParts.length ? ` style="${styleParts.join(";")}"` : "";
  if (isVideo(src)) {
    return `<video src="${src}" autoplay muted loop playsinline${controls ? " controls" : ""}${style}></video>`;
  }
  return `<img src="${src}" alt="${alt}" loading="lazy"${style}>`;
}

// Gallery/drift entries can be a plain string ("images/x/01.jpg") or an
// object with per-image controls: { src, zoom, position, fit }. This
// normalizes either form to the object shape.
function resolveMedia(item) {
  return typeof item === "string" ? { src: item } : item;
}

// Turns a project slug into a valid HTML id (slugs can contain spaces and
// quotes) so each project can be linked to directly: index.html#vitriol-...
function anchorFor(slug) {
  return slug.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

// Wraps any 'quoted' portion of a title in a span so it can be lit up in
// the accent color — e.g. 'VITRIOL' Bachelor End Project.
function highlightQuoted(title) {
  return title.replace(/'([^']+)'/g, `<span class="title-accent">'$1'</span>`);
}

function projectMarkup(p, idx) {
  const pad = (n) => String(n).padStart(2, "0");
  // Only inherit the cover's position/fit/zoom when we're actually showing
  // that same cover image — a distinct heroCover is a different photo, so
  // it shouldn't inherit tuning meant for cover.
  const usingCoverImage = !p.heroCover;
  const heroMedia = coverMedia(p.heroCover || p.cover, p.title, {
    controls: true,
    position: p.heroCoverPosition || (usingCoverImage ? p.coverPosition : null),
    fit: p.heroCoverFit || (usingCoverImage ? p.coverFit : null),
    zoom: p.heroCoverZoom || (usingCoverImage ? p.coverZoom : null),
    rotate: p.heroCoverRotate || (usingCoverImage ? p.coverRotate : null)
  });

  return `
  <article class="project" id="${anchorFor(p.slug)}">
    <section class="wrap p-hero">
      <p class="p-hero__eyebrow reveal"><span class="p-hero__num">${pad(idx + 1)} / ${pad(PROJECTS.length)}</span>${p.category} — ${p.year}</p>
      <h2 class="p-hero__title reveal">${highlightQuoted(p.title)}</h2>
      <div class="p-hero__cover reveal${p.heroCoverAspect ? " p-hero__cover--custom" : ""}"${p.heroCoverAspect ? ` style="aspect-ratio:${p.heroCoverAspect}"` : ""}>
        ${heroMedia}
      </div>
    </section>

    <section class="wrap p-meta">
      <div><span>Role</span><span>${p.role}</span></div>
      <div><span>Year</span><span>${p.year}</span></div>
      <div><span>Category</span><span>${p.category}</span></div>
      <div><span>Tools</span><span>${p.tools.join(", ")}</span></div>
    </section>

    <section class="wrap p-gallery">
      ${p.gallery.slice(0, 5).map((item) => {
        const m = resolveMedia(item);
        return `<figure class="reveal"${m.tall ? ` style="grid-row:span 2"` : ""}>${coverMedia(m.src, `${p.title} detail`, { position: m.position, fit: m.fit, zoom: m.zoom, rotate: m.rotate })}</figure>`;
      }).join("")}
    </section>

    <section class="p-drift">
      <div class="p-drift__track">
        ${p.gallery.map((item) => {
          const m = resolveMedia(item);
          return `<figure>${coverMedia(m.src, `${p.title} detail`, { position: m.position, fit: m.fit, zoom: m.zoom, rotate: m.rotate })}</figure>`;
        }).join("")}
      </div>
    </section>

    <section class="wrap two-col p-body">
      <div class="prose reveal">
        ${p.tagline ? `<p class="p-tagline">${p.tagline}</p>` : ""}
        ${p.description.map((para) => `<p>${para}</p>`).join("")}
      </div>
      <div class="reveal">
        <ul class="meta-list">
          <li><span>Role</span><span>${p.role}</span></li>
          <li><span>Year</span><span>${p.year}</span></li>
          <li><span>Category</span><span>${p.category}</span></li>
        </ul>
        <div class="tag-row">
          ${p.tools.map((t) => `<span class="tag">${t}</span>`).join("")}
        </div>
      </div>
    </section>

    ${p.process && p.process.length ? `
      <section class="wrap p-process">
        <div class="section-head reveal">
          <h2>Process</h2>
        </div>
        <div class="p-process__strip reveal">
          <div class="p-process__track">
            ${p.process.map((item, i) => {
              const m = resolveMedia(item);
              return `
                <figure class="p-process__item">
                  <div class="p-process__frame">${coverMedia(m.src, `${p.title} process step ${i + 1}`, { position: m.position, fit: m.fit, zoom: m.zoom, rotate: m.rotate })}</div>
                  ${m.caption ? `<figcaption>${m.caption}</figcaption>` : ""}
                </figure>
              `;
            }).join("")}
          </div>
        </div>
      </section>
    ` : ""}
  </article>
  `;
}

function renderProjects() {
  const root = document.getElementById("projects-root");
  if (!root) return;
  root.innerHTML = PROJECTS.map(projectMarkup).join("");
  initProcessStrips();
}

// The process filmstrip scrolls itself continuously, like the marquee
// ticker — duplicate the items once so the loop is seamless, then let the
// CSS animation (see .p-process__track) do the rest.
function initProcessStrips() {
  document.querySelectorAll(".p-process__track").forEach((track) => {
    track.innerHTML += track.innerHTML;
  });
}

document.addEventListener("DOMContentLoaded", renderProjects);
