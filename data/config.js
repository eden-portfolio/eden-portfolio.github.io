// ============================================================================
// EVERYTHING YOU'D WANT TO EDIT LIVES IN THIS ONE FILE.
//
//   THEME    — colors, fonts, a few key sizes
//   SITE     — your name, hero text, nav, footer, about page, contact info
//   PROJECTS — every project's title, images, and description
//
// Nothing else needs touching for normal edits. Save the file and refresh
// the page in your browser to see the change.
// ============================================================================

const THEME = {
  colors: {
    background: "#1e1b18",   // page background
    surface: "#1e1b18",      // background behind images before they load
    text: "#f8f3e2",         // main text color
    muted: "#cfa425",        // dimmed text — captions, meta info, labels
    accent: "#dab927",       // the lime highlight color (headline word, dots, hover)
    accent2: "#ff5a3c",      // secondary accent, used sparingly
    line: "rgba(243, 241, 234, 0.14)" // thin dividing lines
  },
  fonts: {
    // Biggest headline font — only the home page "Eden / Portfolio" title uses this.
    display: `"BBH Bartle", "Anton", Impact, "Arial Black", sans-serif`,
    // Smaller titles: logo, ticker words, "Selected Work"/"Contact" headings,
    // the project detail page title, and the About page intro line.
    heading: `"Bitcount Prop Single", "BBH Bartle", sans-serif`,
    // The project title shown under each picture on the home page grid.
    cardTitle: `"Source Code Pro", "Space Grotesk", monospace`,
    // Body / nav / labels font — everything else.
    body: `"Space Grotesk", "Helvetica Neue", Arial, sans-serif`
  },
  sizes: {
    // These set the MAXIMUM size each element grows to on large screens —
    // text still shrinks automatically on smaller windows. Use rem units
    // (1rem ≈ 16px). Bigger number = bigger text.
    heroTitle: "6.2rem",     // the huge "Eden / Portfolio" home page headline
    sectionHeading: "2rem",     // "Selected Work" / "Contact" headings
    pageTitle: "6.5rem",        // project detail page title
    cardTitle: "1.25rem",       // project title on each grid card
    lede: "3.4rem"              // the big intro line on the About page
  }
};

const SITE = {
  name: "EDEN",                 // shown top-left on every page
  homeTabTitle: "Eden Portfolio", // browser tab title on the home page
  // Text that travels around the screen's edge on every page (with a
  // small accent dot on either side).
  borderText: "EDEN PORTFOLIO",

  // Shown briefly full-screen when someone first lands on the site each
  // session, then fades away. Leave unset for a plain pulsing dot — drop a
  // logo image in images/logo/ and point this at it to use that instead.
  // introLogo: "images/logo/logo.png",

  nav: [
    { label: "Work", href: "index.html#projects-root" },
    { label: "About", href: "index.html#about" },
    { label: "Contact", href: "about.html#contact" }
  ],

  hero: {
    // Each line of the big home page headline. Add/remove lines freely.
    // `accent: true` colors that line with THEME.colors.accent instead.
    // Every "o" in these lines is swapped for the spiky-ball image at
    // images/decorations/TITLE SPIKYBALL.png — set oBall: false below to
    // turn that off, or replace that file to use a different graphic.
    lines: [
      { text: "Eden" },
      { text: "Portfolio", accent: true }
    ],
    // Shown under the headline. The project count is added automatically.
    meta: [
      "INDUSTRIAL DESIGN ENGINEERING",
      "TUDELFT"
    ]
  },

  // Words that scroll past in the ticker strip below the hero — what you're
  // capable of. Add/remove/reorder freely.
  marqueeWords: ["Industrial Design", "Animation", "Prototyping", "3D Modelling", "Concept Development", "Visualisation"],

  work: {
    heading: "Selected Work",
    subheading: "2023 — 2026"
  },

  about: {
    // The big intro line at the top of the About page. `accentWord` gets
    // highlighted in the accent color if it appears in `lede`.
    lede: "I'm an industrial design MSc student at TU Delft.",
    accentWord: "MSc",
    // Shown right under the lede, in a smaller font.
    subline: "Working at the intersection of art and tech.",

    // Shown in a square frame underneath the bio/skills section.
    photo: "images/about/photo.jpg",
    // photoZoom: 1.3,  // uncomment to zoom in (1 = no zoom, 1.3 = 30% in, etc.)

    bio: [
      "I came to industrial design as an artist first. I studied at art school before TU Delft, and that still shapes how I work. I'm happiest where art and technology meet, making something real out of an idea.",
      "Mostly, I'm a maker. I love the feeling of a thing taking shape in my hands, whether it's paper, a 3D print, wood, or metal, whatever it needs to be. Prototyping isn't something I rush through to reach the end. It's where I actually think. I'll model something on screen, build the electronics, then print or cut the parts. I like moving across all of it, from digital to physical, until the thing actually works. What pulls me most is interactive work: pieces that respond, move, and draw people in. One day I want to make the kind of art I look up to now."
    ],

    meta: [
      { label: "Based in", value: "Delft - Amsterdam" },
      { label: "Studying at", value: "TU Delft" },
      { label: "Graduating", value: "2028" },
      { label: "Email", value: "edendenhertog@gmail.com" }
    ],

    // Programs you use, grouped by category — each group gets its own small
    // heading. Add/remove/reorder groups and tools freely. `icon` is
    // optional (a plain text tag shows without it); the logos live in
    // images/icons/ — drop a new .svg/.png there to add one.
    tools: [
      {
        category: "CAD & 3D Modelling",
        items: [
          { label: "Fusion 360", icon: "images/icons/fusion.svg" },
          { label: "SolidWorks", icon: "images/icons/solidworks.svg" },
          { label: "Blender", icon: "images/icons/blender.svg" }
        ]
      },
      {
        category: "Animation & Motion",
        items: [
          { label: "Maya", icon: "images/icons/maya.svg" },
          { label: "After Effects", icon: "images/icons/aftereffects.svg" },
          { label: "Unreal Engine", icon: "images/icons/unreal.svg" }
        ]
      },
      {
        category: "Graphic & Video",
        items: [
          { label: "Photoshop", icon: "images/icons/photoshop.svg" },
          { label: "Illustrator", icon: "images/icons/illustrator.svg" },
          { label: "Premiere Pro", icon: "images/icons/premiere.svg" }
        ]
      }
    ],

    // Timeline shown under the tools, connected by small accent dots.
    timeline: [
      { year: "2022", label: "Gerrit Rietveld Academie - Preparatory Year" },
      { year: "2023", label: "TU Delft — Industrial Design Engineering, Bachelor" },
      { year: "Early 2026", label: "Emergence — Student Dreamteam, TU Delft" },
      { year: "2026", label: "TU Delft — Industrial Design Engineering, Master, Integrated Product Design" }
    ],

    contactHeading: "Contact",
    contactSubheading: "",
    contactLinks: [
      { label: "edendenhertog@gmail.com", href: "mailto:edendenhertog@gmail.com" },
      { label: "0638056618", href: "tel:+31638056618" }
    ]
  },

  footer: {
    tagline: "Industrial Design MSc",
    ctaLabel: "Get in touch →"
  }
};

// ============================================================================
// PROJECTS — one object per project. To add a new one: copy an existing
// object, give it a unique `slug`, create a matching folder in images/,
// and point `cover`/`gallery` at your photos.
//
// ZOOMING ANY IMAGE — every image slot on a project supports a zoom value
// (1 = no zoom, 1.5 = 50% in, 2 = 100% in, etc.):
//   - Cover (home grid card):        coverZoom: 1.4
//   - Hero image (project page top): heroCoverZoom: 1.2   (falls back to coverZoom if unset)
//   - Next-project background:       uses that project's own coverZoom
//   - Gallery / drift-strip images:  turn that one entry into an object
//       instead of a plain string, e.g.
//         gallery: [
//           "images/x/01.jpg",                       // normal, no zoom
//           { src: "images/x/02.jpg", zoom: 1.3 },    // zoomed in 30%
//           { src: "images/x/03.jpg", zoom: 1.3, position: "top" }
//         ]
//   - `position` (e.g. "top", "75% center") and `fit` ("cover"/"contain")
//     work the same way, per image, alongside zoom.
//   - Add `rotate: 90` (or -90, 180) to rotate just that image — handy for a
//     phone photo that came out sideways. Works on cover/heroCover
//     (coverRotate / heroCoverRotate) and per gallery/process image.
//   - In the p-gallery grid specifically (the first 5 images, laid out in a
//     fixed-height grid), add `tall: true` to make just that one image
//     twice as tall as the others, e.g. { src: "images/x/01.jpg", tall: true }
//   - In `process` specifically, add `caption: "Sketching"` to show a short
//     title underneath that image.
//   - Add `cursorImage: "images/x/icon.png"` to a project and, on the home
//     page, the mouse cursor turns into that picture while hovering its
//     card (instead of the usual "VIEW" circle). Nice for a small icon,
//     material swatch, or detail shot representing the project.
//   - The numbered row right after the big title (the "overview") shows
//     each project's normal cover by default. Add `overviewThumb: "images/
//     overview thumbnails/yourfile.jpg"` (image OR short video) to show a
//     different picture there instead — drop files in that folder.
//
// LAYOUT — where each project sits in "Selected Work". This is a freeform
// canvas (like pinning pictures on a poster), not an automatic grid: every
// project needs a `layout: { x, y, w }`, all plain numbers = percent of the
// canvas — x/y is the top-left corner, w is how wide the picture is (its
// height follows automatically from its own image). Cards can overlap on
// purpose. If you're designing this in Canva or similar: set your canvas
// to the same width:height ratio as --canvas-ratio below (css/style.css,
// search "FREEFORM CANVAS") and your percentages will line up exactly —
// tell me that canvas size and I'll set the ratio to match. On phone-sized
// screens this switches to a plain stacked list automatically (layout is
// ignored there — a pixel-precise poster layout doesn't work on a narrow
// screen anyway).
//
// OVERVIEW LAYOUT — same idea, separate field: `overviewLayout: { x, y, w }`
// positions a project on the numbered thumbnail page right after the hero
// (search "OVERVIEW" in css/style.css for --overview-canvas-ratio). Only
// projects with one show up there — a project with just `layout` (no
// overviewLayout) still gets a number in "Selected Work", just skips the
// thumbnail page. Add `z: 2` (default 1) to make one thumbnail stack above
// its neighbors where they overlap instead of the default array order.
//
// COLOR+ALPHA VIDEO — no browser plays a <video>'s transparency directly,
// only images can show real alpha. To still use a *video* with a
// transparent background (overviewThumbAlpha instead of overviewThumb),
// the source file needs to be encoded as color on the left half and the
// alpha mask (as grayscale) on the right half of a double-wide frame —
// js/render.js (initAlphaVideos) draws both halves to a canvas each frame
// and recombines them into one real alpha channel. To encode a new one
// from a transparent .mov, in the same folder run:
//   ffmpeg -i in.mov -filter_complex "[0:v]format=yuva420p,split[rgb][a];
//   [rgb]format=rgb24[rgbout];[a]alphaextract,format=gray[aout];
//   [rgbout][aout]hstack=inputs=2[v]" -map "[v]" -c:v libx264 -crf 22
//   -pix_fmt yuv420p -an out-alpha.mp4
// ============================================================================

const PROJECTS = [
  {
    slug: "rewired interactive artwork",
    title: "'Rewired' Interactive Artwork",
    category: "Art & Tech Design",
    year: "2026",
    layout: { x: 35, y: 2, w: 30 },
    overviewLayout: { x: 26, y: 31, w: 21 },
    // Shown in the numbered overview row instead of the main cover.
    overviewThumb: "images/overview thumbnails/02 rewire.jpeg",
    tagline: "an interactive artwork exploring the brain's attractor landscape",
    blurb: "An interactive artwork about human neurology—in particular the brain's attractor landscape. I built it with Emergence, a TU Delft student team that spends half a year volunteering where art meets technology, making an artwork and doing real research alongside it. We developed the piece in collaboration with a neuroscientist. It's been shown at BRUTUS (Rotterdam), NXT Museum (Amsterdam), and Highlight Festival (Delft), and it's now heading to Ars Electronica in Linz, one of the world's leading festivals for art and technology.",
    cover: "images/rewired inetarctive artwork/cover rewire.jpg",
    gallery: [
      "images/rewired inetarctive artwork/01 rewire.jpg",
      "images/rewired inetarctive artwork/02 rewire.jpeg",
      "images/rewired inetarctive artwork/03 rewire.jpg",
      "images/rewired inetarctive artwork/04 rewire.mp4"
    ],
    process: [
      { src: "images/rewired inetarctive artwork/process/01.mp4" },
      { src: "images/rewired inetarctive artwork/process/02.mp4" },
      { src: "images/rewired inetarctive artwork/process/03.mp4" },
      { src: "images/rewired inetarctive artwork/process/04.jpg" },
      { src: "images/rewired inetarctive artwork/process/05.mp4" }
    ],
    role: "Electronics, software, mechanical design, and visual development ",
    tools: ["Fusion 360", "Blender", "Python"],
    description: [
      "With the Emergence student team I built ten poles that notice you and react. Walk up to one and it slowly opens, lights up and makes sound, as if you woke something up. I designed how they look and move, and built what's inside: 3D-printed gears, stepper motors, distance sensors, LED rings and the code on the ESP32 boards, all talking to each other and to the sound. The hard part was making ten moving objects feel calm and alive instead of mechanical. Rewired was shown at Ars Electronica in Linz, NXT Museum and BRUTUS."
    ]
  },
  {
    slug: "'VITRIOL' BACHELOR END PROJECT",
    title: "'VITRIOL' Bachelor End Project",
    category: "Product Design",
    year: "2025",
    // Placeholder position — see the LAYOUT note above. Adjust freely.
    layout: { x: 0, y: 0, w: 30 },
    overviewLayout: { x: 11, y: 9, w: 19, z: 2 },
    // On the home page, hovering this card's picture turns the mouse
    // cursor into this silhouette instead of the usual "VIEW" circle.
    cursorImage: "images/logo/CURSOR/vitriol cursor.png",
    // Shown in the numbered overview row instead of the main cover.
    overviewThumbAlpha: "images/overview thumbnails/01-alpha.mp4",
    // One-sentence pitch shown under the title on the home grid card.
    tagline: "a mystery puzzle to unlock a drink",
    // Keeps this card's normal column width but makes its frame taller
    // than the others, so it sticks up above its row neighbor.
    cardAspect: "4 / 6.5",
    blurb: "For my bachelor graduation project, I designed an interactive mystery drink for Sherlocked, an escape room company. The brief was to design a drink with a mystery built into it: instead of ordering a regular cocktail, the guest gets one with a puzzle attached. Drawing on the planetarium from Sherlocked's Alchemist escape room, I built a piece where the guest works through a series of linked puzzles to unlock their cocktail, served in an on-theme glass.",
    cover: "images/BEP/cover without background bep.png",
    coverFit: "contain",
    coverZoom: 2.7,
    coverTransparent: true,
    // Used only on this project's own page (the big top image) — the home
    // page grid always shows `cover` above.
    heroCover: "images/BEP/00.JPG",
    gallery: [
      "images/BEP/01.JPG",
      "images/BEP/02.MP4",
      "images/BEP/03.MP4",
      "images/BEP/04.MP4",
      "images/BEP/05.JPG"
    ],
    // Process photos, laid out in a row (scroll — or scroll-wheel while
    // hovering — to see more). Drop real shots into images/BEP/process/ and
    // list them here in order. Add a `caption` to any entry to show a short
    // title underneath that image, e.g. { src: "...", caption: "Sketching" }.
    process: [
      { src: "images/BEP/process/01.png", caption: "Concept models" },
      { src: "images/BEP/process/02.png", caption: "Concept models" },
      { src: "images/BEP/process/03.png", caption: "Moodboards" },
      { src: "images/BEP/process/04.png", caption: "Paper and scrap prototype " },
      { src: "images/BEP/process/05.png", caption: "Wooden prototype" },
      { src: "images/BEP/process/06.png", caption: "Final build and render" }
    ],
    role: "Product designer",
    tools: ["SolidWorks", "Laser cutting", "3D printing", "Woodworking"],
    description: [
      "Sherlocked is an escape room bar, and they asked me to design a puzzle that guests have to crack to unlock their cocktail. I started from their Alchemist room and its planetarium and used that as the world the drink lives in, so the puzzle feels like part of their universe instead of something bolted on. I sketched, modelled it in Fusion, then got it into physical form fast with laser-cut wood and 3D prints so I could hold it and test the puzzle. A lot of it was proper woodworking: shaping, sanding and finishing the wooden body by hand until it felt like an old instrument. A mystery drink only works if the reveal feels earned, so most of my effort went into the moment the guest cracks it and the cocktail is theirs."
    ]
  },
  {
    slug: "CURTA",
    title: "CURTA",
    category: "Product Design",
    year: "2024",
    // Sits bridging the gap between VITRIOL, Rewired, and carpet above it —
    // now just a direct position on the freeform canvas (see LAYOUT note),
    // no need for the old bleed-out-of-a-grid-cell trick anymore.
    layout: { x: 12, y: 26, w: 48 },
    overviewLayout: { x: 58, y: 26, w: 32 },
    // Shown in the numbered overview row instead of the main cover.
    overviewThumbAlpha: "images/overview thumbnails/04-alpha.mp4",
    // The "wide" card size above uses a landscape 16:10 frame, which badly
    // mismatches this portrait photo — "cover" was cropping real content
    // off the top (the antenna piece) to fill that shape. "contain" always
    // shows the whole picture, letterboxed if needed, no matter the frame.
    coverFit: "contain",
    tagline: "a 2-metre calculator that opens up the archive",
    blurb: "[EDIT ME] a short paragraph describing this project.",
    cover: "images/CURTA/cover.png",
    // (No coverZoom here — the card now uses coverProtrude below, and a
    // zoom<1 was leaving background-colored gaps top/bottom inside the
    // protruding area that read as the picture getting clipped.)
    // cover.png is a tall portrait cutout — the hero banner is normally a
    // wide 16:9 box, which would either crop it or shrink it down to a
    // thin letterboxed strip. Instead this makes the hero box match the
    // image's own (tall) proportions exactly, so it fills that box edge to
    // edge with no zoom or letterboxing needed.
    heroCoverFit: "contain",
    heroCoverAspect: "1000 / 1080",
    // cover.png is a transparent cutout — the glow on hover traces its
    // silhouette instead of the card's rectangle (see .card--transparent
    // in css/style.css).
    coverTransparent: true,
    gallery: [
      "images/CURTA/04.mp4",
      "images/CURTA/02.jpg",
      "images/CURTA/03.mp4",
      "images/CURTA/01.jpg",
      "images/CURTA/05.jpg",
      "images/CURTA/06.jpg"
    ],
    role: "Product designer",
    tools: ["Unreal Engine", "SolidWorks", "Laser cutting", "3D printing"],
    description: [
      "TU Delft Library wanted more people to discover its archive and all the objects kept in it. I picked one of them, the Curta, a tiny mechanical calculator from the 1940s, and blew it up into a 2-metre wooden replica that stands in the library. People can play with it like the real thing, turning and sliding the parts, and inside it there's a VR experience that takes you further into the archive. I wanted a curious object people walk up to on their own, not another poster telling them the archive exists."
    ]
  },
  {
    slug: "Winner carpet design",
    title: "'CHARCOAL' Winner carpet design",
    category: "Product Design",
    year: "2021",
    layout: { x: 70, y: 0, w: 30 },
    overviewLayout: { x: 42, y: 10, w: 28 },
    // Shown in the numbered overview row instead of the main cover.
    overviewThumbAlpha: "images/overview thumbnails/03-alpha.mp4",
    tagline: "a competition-winning carpet, now in production",
    blurb: "After entering a carpet design competition, my design was selected as the winner, earning a €1,000 prize. It went into production and can still be purchased today.",
    // cover.png is a tall portrait photo — this makes the hero box match
    // its own proportions instead of squeezing it into the usual wide
    // 16:9 banner, so the whole picture shows up big.
    heroCoverFit: "contain",
    heroCoverAspect: "718 / 1080",
    cover: "images/carpet/cover.png",
    gallery: [
      "images/carpet/02.png",
      "images/carpet/03.png",
      "images/carpet/05.png",
      "images/carpet/06.png",
      "images/carpet/07.png",
      "images/carpet/08.png"
    ],
    role: "Design",
    tools: ["Photoshop"],
    description: [
      "I designed Charcoal for a rug design competition and won the €1,000 prize, and the rug then went into production. The idea came from coal and what it means for sustainability: the fuel we're slowly burning out of. I translated that quite literally. The dark shapes are pieces of coal and the orange is the glow of them burning out, like the last embers of a fire. Underneath the warm colours it's a quiet reminder of that ending. It was the first time I saw something I designed made for real and sold, and that's a feeling I'm still chasing."
    ]
  }
];
