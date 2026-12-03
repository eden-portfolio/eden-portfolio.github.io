// Populates every page's shared chrome (logo, nav, footer) and, where
// present, the home page hero/marquee and the about page content — all
// from the single SITE object in data/config.js. Registered before
// render.js/main.js so their DOMContentLoaded handlers (grid build, nav
// active-state, scroll reveal) see the finished markup.

function renderChrome() {
  const logo = document.getElementById("site-logo");
  if (logo) logo.textContent = SITE.name;

  const nav = document.getElementById("site-nav");
  if (nav) {
    nav.innerHTML = SITE.nav.map((item) =>
      `<a href="${item.href}">${item.label}</a>`
    ).join("");
  }

  const copyright = document.getElementById("footer-copyright");
  if (copyright) copyright.textContent = `© 2026 ${SITE.name}`;

  const tagline = document.getElementById("footer-tagline");
  if (tagline) tagline.textContent = SITE.footer.tagline;

  const cta = document.getElementById("footer-cta");
  if (cta) cta.textContent = SITE.footer.ctaLabel;
}

// Swaps every "o"/"O" in the hero title for the spiky-ball decoration —
// drop a different image at images/decorations/TITLE SPIKY BALL.png to
// change it. Set SITE.hero.oBall to false to turn this off entirely. The
// "o" itself stays in the markup (invisible) so it keeps its normal
// letter-width in the line — the ball is layered on top of it and allowed
// to spill over the neighboring letters rather than pushing them apart.
const HERO_O_BALL_ANGLES = [-16, 12, -26, 20, -8, 28];
function ballifyO(text) {
  if (SITE.hero.oBall === false) return text;
  const src = "images/decorations/TITLE SPIKYBALL.png";
  let i = 0;
  return text.replace(/o/gi, (letter) => {
    const angle = HERO_O_BALL_ANGLES[i % HERO_O_BALL_ANGLES.length];
    i++;
    return `<span class="o-wrap">${letter}<img class="hero-o-ball" style="transform:translate(-50%,-50%) rotate(${angle}deg)" src="${src}" alt=""></span>`;
  });
}

function renderHero() {
  const title = document.getElementById("hero-title");
  if (!title) return;

  title.innerHTML = SITE.hero.lines.map((line) =>
    `<span class="line"><span${line.accent ? ' class="accent"' : ""}>${ballifyO(line.text)}</span></span>`
  ).join("");

  const meta = document.getElementById("hero-meta");
  if (meta) {
    meta.innerHTML = SITE.hero.meta.map((line) => `<span>${line}</span>`).join("");
  }

  const marquee = document.getElementById("marquee-track");
  if (marquee) {
    marquee.innerHTML = SITE.marqueeWords.map((w) => `<span>${w}</span>`).join("");
  }

  const workHeading = document.getElementById("work-heading");
  if (workHeading) workHeading.textContent = SITE.work.heading;

  const workSub = document.getElementById("work-subheading");
  if (workSub) workSub.textContent = SITE.work.subheading;

  document.title = SITE.homeTabTitle;
}

function renderAbout() {
  const lede = document.getElementById("about-lede");
  if (!lede) return;

  const accentWord = SITE.about.accentWord;
  const ledeHtml = accentWord
    ? SITE.about.lede.replace(accentWord, `<span class="accent">${accentWord}</span>`)
    : SITE.about.lede;
  lede.innerHTML = ledeHtml;

  const subline = document.getElementById("about-sub");
  if (subline) subline.textContent = SITE.about.subline;

  const photo = document.getElementById("about-photo");
  if (photo && SITE.about.photo) {
    photo.src = SITE.about.photo;
    photo.alt = SITE.name;
    if (SITE.about.photoZoom) {
      photo.style.setProperty("--cover-zoom", SITE.about.photoZoom);
    }
  }

  const bio = document.getElementById("about-bio");
  if (bio) bio.innerHTML = SITE.about.bio.map((p) => `<p>${p}</p>`).join("");

  const meta = document.getElementById("about-meta");
  if (meta) {
    meta.innerHTML = SITE.about.meta.map((item) =>
      `<li><span>${item.label}</span><span>${item.value}</span></li>`
    ).join("");
  }

  const tags = document.getElementById("about-tags");
  if (tags) {
    const tag = (t) =>
      `<span class="tag">${t.icon ? `<img src="${t.icon}" alt="" loading="lazy">` : ""}${t.label}</span>`;
    tags.innerHTML = SITE.about.tools.map((group) => `
      <div class="tool-group">
        <span class="tool-group__label">${group.category}</span>
        <div class="tool-group__tags">${group.items.map(tag).join("")}</div>
      </div>
    `).join("");
  }

  const timeline = document.getElementById("about-timeline");
  if (timeline && SITE.about.timeline) {
    timeline.innerHTML = `<div class="about-timeline__track">${
      SITE.about.timeline.map((item) => `
        <div class="about-timeline__item">
          <span class="about-timeline__dot"></span>
          <span class="about-timeline__year">${item.year}</span>
          <span class="about-timeline__label">${item.label}</span>
        </div>
      `).join("")
    }</div>`;
  }

  const contactHeading = document.getElementById("contact-heading");
  if (contactHeading) contactHeading.textContent = SITE.about.contactHeading;

  const contactSub = document.getElementById("contact-subheading");
  if (contactSub) contactSub.textContent = SITE.about.contactSubheading;

  const contactLinks = document.getElementById("contact-links");
  if (contactLinks) {
    contactLinks.innerHTML = SITE.about.contactLinks.map((link) =>
      `<a class="big" href="${link.href}" data-cursor="link">${link.label}</a>`
    ).join("");
  }

  // The about section also sits on the home page, under the title — keep
  // the home tab title there, only rename the tab on about.html itself.
  if (!document.getElementById("hero-title")) document.title = `About — ${SITE.name}`;
}

document.addEventListener("DOMContentLoaded", () => {
  renderChrome();
  renderHero();
  renderAbout();
});
