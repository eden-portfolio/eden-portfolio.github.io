// Shared behaviour for every page: custom cursor, marquee loop, scroll
// reveal, and the horizontal "drift" strips on project pages.

function initCursor() {
  const cursor = document.getElementById("cursor");
  if (!cursor) return;
  // Phones/tablets have no mouse to follow — remove the dot entirely
  // instead of leaving it stuck in a corner or jumping to each tap.
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    cursor.remove();
    return;
  }

  // Holds a project's cursorImage (see initCursor's mouseover below) — an
  // actual <img>, not a circular background, so the cursor takes the
  // picture's own silhouette (transparent PNG) instead of a filled disc.
  const cursorImg = document.createElement("img");
  cursorImg.className = "cursor__img";
  cursorImg.alt = "";
  cursor.appendChild(cursorImg);

  let x = 0, y = 0, cx = 0, cy = 0;
  window.addEventListener("mousemove", (e) => { x = e.clientX; y = e.clientY; });

  // Lerp toward the real pointer position for a slightly trailing feel.
  function tick() {
    cx += (x - cx) * 0.22;
    cy += (y - cy) * 0.22;
    cursor.style.transform = `translate(${cx}px, ${cy}px)`;
    requestAnimationFrame(tick);
  }
  tick();

  const HINTS = { view: "VIEW", scrub: "SCROLL" };
  document.addEventListener("mouseover", (e) => {
    // A project with cursorImage set (data/config.js) replaces the usual
    // VIEW hint with that picture — a small personal touch per project.
    const imgHost = e.target.closest("[data-cursor-img]");
    const hint = e.target.closest("[data-cursor='view'], [data-cursor='scrub']");
    const link = e.target.closest("a, button");
    if (imgHost) {
      cursorImg.src = imgHost.dataset.cursorImg;
      cursor.classList.add("is-image");
    } else if (hint) {
      cursor.classList.add("is-view");
      cursor.textContent = HINTS[hint.dataset.cursor];
    } else if (link) {
      cursor.classList.add("is-link");
    }
  });
  document.addEventListener("mouseout", (e) => {
    const imgHost = e.target.closest("[data-cursor-img]");
    const hint = e.target.closest("[data-cursor='view'], [data-cursor='scrub']");
    const link = e.target.closest("a, button");
    if (imgHost) {
      cursor.classList.remove("is-image");
      cursorImg.src = "";
    } else if (hint) {
      cursor.classList.remove("is-view");
      cursor.textContent = "";
    } else if (link) {
      cursor.classList.remove("is-link");
    }
  });
}

function initMarquee() {
  document.querySelectorAll(".marquee__track").forEach((track) => {
    track.innerHTML += track.innerHTML; // duplicate once for a seamless loop
  });
}

function initReveal() {
  const els = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  els.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 6) * 0.06}s`;
    io.observe(el);
  });
}

// Shifts a full-bleed image strip sideways in proportion to how far its
// section has scrolled through the viewport — pure scroll-position math,
// so it never fights the browser's native scrolling.
function initDrift() {
  const tracks = document.querySelectorAll(".p-drift__track");
  if (!tracks.length) return;

  function update() {
    const vh = window.innerHeight;
    tracks.forEach((track) => {
      const section = track.closest(".p-drift");
      const rect = section.getBoundingClientRect();
      const progress = (vh - rect.top) / (vh + rect.height);
      const clamped = Math.min(1, Math.max(0, progress));
      const shift = (clamped - 0.5) * 160;
      track.style.transform = `translateX(${-shift}px)`;
    });
  }
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
}

// Sends a chain of "• TEXT •" units traveling around the viewport's edge
// using CSS motion-path (offset-path: inset(0) traces the frame's own
// box). Multiple copies with staggered negative animation-delay make it
// read as one continuous loop rather than a single lap.
function initBorderFrame() {
  const frame = document.getElementById("border-frame");
  if (!frame) return;

  const text = (typeof SITE !== "undefined" && SITE.borderText) || "EDEN PORTFOLIO";
  const COUNT = 10;
  const DURATION = 150;

  frame.innerHTML = Array.from({ length: COUNT }).map((_, i) => `
    <span class="border-frame__item" style="animation-delay:-${((i / COUNT) * DURATION).toFixed(2)}s">
      <i class="border-frame__dot"></i>${text}<i class="border-frame__dot"></i>
    </span>
  `).join("");

  frame.style.setProperty("--border-frame-duration", `${DURATION}s`);
}

// Plays the curtain reveal once per browser session (the blocking script
// in each page's <head> already hid it via .no-intro on repeat visits, so
// if we get here it's the first page of a new session — animate it away).
function initIntro() {
  const intro = document.getElementById("intro");
  if (!intro || document.documentElement.classList.contains("no-intro")) return;

  if (typeof SITE !== "undefined" && SITE.introLogo) {
    intro.innerHTML = `<img class="intro__logo" src="${SITE.introLogo}" alt="${SITE.name || ""}">`;
  }

  window.setTimeout(() => {
    intro.classList.add("is-leaving");
    intro.addEventListener("transitionend", () => intro.remove(), { once: true });
  }, 850);
}

// Treats the title page as its own "page": one scroll down from it moves
// you fully onto whatever comes right after it (the about section), and
// scrolling up from the very top of that section jumps back to the title.
// Everywhere else scrolling is completely normal, so it never fights you
// further down the page. Desktop wheel/trackpad only; touch devices get
// normal continuous scrolling, which suits mobile better anyway.
function initScrollStages() {
  const hero = document.querySelector(".hero");
  const first = hero && hero.nextElementSibling;
  if (!hero || !first) return;

  const EPSILON = 40;
  let animating = false;

  function goTo(el) {
    animating = true;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => { animating = false; }, 900);
  }

  window.addEventListener("wheel", (e) => {
    if (animating) return;
    const y = window.scrollY;
    const firstTop = first.offsetTop;
    if (e.deltaY > 0 && y < firstTop - EPSILON) {
      e.preventDefault();
      goTo(first);
    } else if (e.deltaY < 0 && y > 0 && y <= firstTop + EPSILON) {
      e.preventDefault();
      goTo(hero);
    }
  }, { passive: false });
}

// "Back to top" at the very bottom of the home page — glides back up to the
// about section (not the title page) instead of jumping there instantly.
function initBackToTop() {
  const link = document.getElementById("back-to-top");
  const about = document.getElementById("about");
  if (!link || !about) return;
  link.addEventListener("click", (e) => {
    e.preventDefault();
    about.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function initNavActive() {
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".site-nav a").forEach((a) => {
    if (a.getAttribute("href") === path) a.classList.add("is-active");
  });
}

// ============================================================================
// QUIRKY EXTRAS — each one is self-contained. To remove any of them, just
// delete its init call in the DOMContentLoaded block at the bottom of this
// file (and optionally its matching CSS block, clearly labelled to match).
// ============================================================================

// Section headings ("Selected Work", "Process", "Contact"...) scramble
// through random characters before settling on the real text, the first
// time they scroll into view.
function initScrambleHeadings() {
  const CHARS = "!<>-_\\/[]{}—=+*^?#$%";
  document.querySelectorAll(".section-head h2").forEach((el) => {
    const final = el.textContent;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        io.unobserve(el);
        let iteration = 0;
        const interval = setInterval(() => {
          el.textContent = final
            .split("")
            .map((char, i) => {
              if (char === " ") return " ";
              if (i < iteration) return final[i];
              return CHARS[Math.floor(Math.random() * CHARS.length)];
            })
            .join("");
          iteration += final.length / 18;
          if (iteration >= final.length) {
            el.textContent = final;
            clearInterval(interval);
          }
        }, 30);
      });
    }, { threshold: 0.6 });
    io.observe(el);
  });
}

// Nav links (and the footer CTA) drift slightly toward the cursor when it's
// nearby, snapping back on mouse-leave.
function initMagneticLinks() {
  const magnets = document.querySelectorAll(".site-nav a, #footer-cta");
  magnets.forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });
}

// Pinned "03 / 06" counter (home page only) tracking whichever project
// is currently crossing the middle of the viewport as you scroll.
function initProgressDots() {
  const counter = document.getElementById("progress-counter");
  const cards = document.querySelectorAll(".project-stack .project");
  if (!counter || !cards.length) return;

  const total = cards.length;
  const pad = (n) => String(n).padStart(2, "0");
  const active = new Set();

  function render() {
    if (!active.size) {
      counter.classList.remove("is-visible");
      return;
    }
    const current = Math.min(...active) + 1;
    counter.innerHTML = `<strong>${pad(current)}</strong> / ${pad(total)}`;
    counter.classList.add("is-visible");
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const idx = Array.from(cards).indexOf(entry.target);
      if (entry.isIntersecting) active.add(idx);
      else active.delete(idx);
    });
    render();
  }, { rootMargin: "-45% 0px -45% 0px" });

  cards.forEach((card) => io.observe(card));
}

// A little burst of accent-colored dots on every click — echoes the dots
// used everywhere else on the site (cursor, borders, timeline).
function initClickBurst() {
  document.addEventListener("click", (e) => {
    const count = 6;
    for (let i = 0; i < count; i++) {
      const dot = document.createElement("span");
      dot.className = "click-burst-dot";
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const distance = 26 + Math.random() * 18;
      dot.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
      dot.style.setProperty("--dy", `${Math.sin(angle) * distance}px`);
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
      document.body.appendChild(dot);
      dot.addEventListener("animationend", () => dot.remove());
    }
  });
}

// Type "eden" anywhere on the page to trigger a shower of accent dots
// falling from the top of the screen — a small hidden signature, in the
// same spirit as the puzzle mechanisms in the VITRIOL and Rewired projects.
function initEasterEgg() {
  const CODE = "eden";
  let typed = "";
  document.addEventListener("keydown", (e) => {
    if (e.key.length > 1) return; // ignore Shift, Enter, arrows, etc.
    typed = (typed + e.key.toLowerCase()).slice(-CODE.length);
    if (typed !== CODE) return;
    typed = "";

    const count = 40;
    for (let i = 0; i < count; i++) {
      const dot = document.createElement("span");
      dot.className = "egg-dot";
      dot.style.left = `${Math.random() * 100}vw`;
      dot.style.animationDelay = `${Math.random() * 0.6}s`;
      dot.style.animationDuration = `${1.6 + Math.random() * 1}s`;
      document.body.appendChild(dot);
      dot.addEventListener("animationend", () => dot.remove());
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initCursor();
  initMarquee();
  initBorderFrame();
  initReveal();
  initDrift();
  initNavActive();
  initIntro();
  initScrollStages();
  initBackToTop();

  // Quirky extras — remove any line here to turn that one off.
  initScrambleHeadings();
  initMagneticLinks();
  initClickBurst();
  initEasterEgg();
  initProgressDots();
});
