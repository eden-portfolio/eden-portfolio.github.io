// ============================================================================
// Site content and settings.
//
//   THEME    — colors, fonts, a few key sizes
//   SITE     — name, title page, nav, about section, contact, footer
//   PROJECTS — every project's title, images, and description, in the order
//              they appear on the page
// ============================================================================

const THEME = {
  colors: {
    background: "#1e1b18",   // page background
    surface: "#1e1b18",      // background behind images before they load
    text: "#f8f3e2",         // main text color
    muted: "#cfa425",        // captions, meta info, labels
    accent: "#dab927",       // highlight color (title, dots, hover)
    accent2: "#ff5a3c",      // secondary accent, used sparingly
    line: "rgba(243, 241, 234, 0.14)" // thin dividing lines
  },
  fonts: {
    // The big "Eden / Portfolio" title.
    display: `"BBH Bartle", "Anton", Impact, "Arial Black", sans-serif`,
    // Logo, ticker words, section headings, project titles, about intro.
    heading: `"Bitcount Prop Single", "BBH Bartle", sans-serif`,
    cardTitle: `"Source Code Pro", "Space Grotesk", monospace`,
    // Everything else.
    body: `"Space Grotesk", "Helvetica Neue", Arial, sans-serif`
  },
  sizes: {
    // Maximum sizes on large screens — text shrinks automatically on
    // smaller ones. 1rem ≈ 16px.
    heroTitle: "6.2rem",        // "Eden / Portfolio" title
    sectionHeading: "2rem",     // "Process" / "Contact" headings
    pageTitle: "6.5rem",        // project titles
    cardTitle: "1.25rem",
    lede: "3.4rem"              // the big intro line of the about section
  }
};

const SITE = {
  name: "EDEN",                   // shown top-left on every page
  homeTabTitle: "Eden Portfolio", // browser tab title
  // Text that travels around the screen's edge.
  borderText: "EDEN PORTFOLIO",

  nav: [
    { label: "Work", href: "index.html#projects-root" },
    { label: "About", href: "index.html#about" },
    { label: "Contact", href: "about.html#contact" }
  ],

  hero: {
    // Each line of the title. `accent: true` colors that line. Every "o" is
    // swapped for the spiky-ball image at images/decorations/TITLE
    // SPIKYBALL.png — set oBall: false to turn that off.
    lines: [
      { text: "Eden" },
      { text: "Portfolio", accent: true }
    ],
    // Shown under the title.
    meta: [
      "INDUSTRIAL DESIGN ENGINEERING",
      "TUDELFT"
    ]
  },

  // Words in the scrolling ticker strip near the bottom of the page.
  marqueeWords: ["Industrial Design", "Animation", "Prototyping", "3D Modelling", "Concept Development", "Visualisation"],

  about: {
    // Big intro line; `accentWord` is highlighted in the accent color.
    lede: "I'm an industrial design MSc student at TU Delft.",
    accentWord: "MSc",
    subline: "Working at the intersection of art and tech.",

    photo: "images/about/photo.jpg",
    // photoZoom: 1.3,  // 1 = no zoom, 1.3 = 30% in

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

    // Programs, grouped by category. `icon` is optional; logos live in
    // images/icons/.
    tools: [
      {
        category: "CAD & 3D Modelling",
        items: [
          { label: "Fusion 360", icon: "images/icons/fusion.svg" },
          { label: "SolidWorks", icon: "images/icons/solidworks.svg" },
          { label: "Rhino", icon: "images/icons/rhino.svg" },
          { label: "Grasshopper", icon: "images/icons/grasshopper.svg" },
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
// PROJECTS — shown one after another, in this order.
//
// Image options (per project):
//   heroCover            the big top image (defaults to `cover`)
//   heroCoverFit         "cover" (crop to fill) or "contain" (show whole image)
//   heroCoverAspect      e.g. "718 / 1080" for a tall image
//   heroCoverZoom / heroCoverPosition / heroCoverRotate
//
// Gallery / process entries can be a plain path or an object:
//   { src: "images/x/02.jpg", zoom: 1.3, position: "top", fit: "contain",
//     rotate: 90, tall: true, caption: "Sketching" }
//   (`tall` works in the gallery grid, `caption` under process images.)
// ============================================================================

const PROJECTS = [
  {
    slug: "rewired interactive artwork",
    title: "'Rewired' Interactive Artwork",
    category: "Art & Tech Design",
    year: "2026",
    tagline: "an interactive artwork exploring the brain's attractor landscape",
    cover: "images/rewired inetarctive artwork/cover rewire.jpg",
    gallery: [
      "images/rewired inetarctive artwork/01 rewire.jpg",
      "images/rewired inetarctive artwork/02 rewire.jpeg",
      "images/rewired inetarctive artwork/03 rewire.jpg",
      "images/rewired inetarctive artwork/04 rewire.mp4"
    ],
    process: [
      { src: "images/rewired inetarctive artwork/process/01.mp4", caption: "First concept render" },
      { src: "images/rewired inetarctive artwork/process/02.mp4", caption: "First concept render" },
      { src: "images/rewired inetarctive artwork/process/03.mp4", caption: "Eye tracking concept" },
      { src: "images/rewired inetarctive artwork/process/04.jpg", caption: "Electrical components assembly" },
      { src: "images/rewired inetarctive artwork/process/05.mp4", caption: "Eye tracking concept" }
    ],
    role: "Electronics, software, mechanical design, and visual development",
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
    tagline: "a mystery puzzle to unlock a drink",
    cover: "images/BEP/cover without background bep.png",
    heroCover: "images/BEP/00.JPG",
    gallery: [
      "images/BEP/01.JPG",
      "images/BEP/02.MP4",
      "images/BEP/03.MP4",
      "images/BEP/04.MP4",
      "images/BEP/05.JPG"
    ],
    process: [
      { src: "images/BEP/process/01.png", caption: "Concept models" },
      { src: "images/BEP/process/02.png", caption: "Concept models" },
      { src: "images/BEP/process/03.png", caption: "Moodboards" },
      { src: "images/BEP/process/04.png", caption: "Paper and scrap prototype" },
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
    tagline: "a 2-metre calculator that opens up the archive",
    cover: "images/CURTA/cover.png",
    coverFit: "contain",
    // Tall cutout image — the top box takes its own proportions so it
    // isn't cropped or letterboxed.
    heroCoverFit: "contain",
    heroCoverAspect: "1000 / 1080",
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
    tagline: "a competition-winning carpet, now in production",
    cover: "images/carpet/cover.png",
    // Tall portrait photo — the top box takes its own proportions so the
    // whole picture shows.
    heroCoverFit: "contain",
    heroCoverAspect: "718 / 1080",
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
