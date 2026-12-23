/* ------------------------------------------------------------------
   Everything you read on naimish.dev lives in this one file.
   Change the text, save, refresh. No build step.
------------------------------------------------------------------- */
const GITHUB = "https://github.com/naimish-dev7";

window.PORTFOLIO = {
  name: "Naimish",                       // the giant word in the hero
  fullName: "Naimish — naimish.dev",     // browser tab title
  role: "13-year-old developer, builder, creator",
  startAltitude: 3800,                   // metres shown on the altimeter at the top of the page

  about: {
    label: "About me · naimish.dev",
    headline: ["Built straight", "from my phone."],
    body:
      "I'm Naimish, a 13-year-old web developer turning ambitious ideas into Android AI bridges, " +
      "full-stack PWAs, 3D WebGL2 worlds and mobile-first browser games — coded, compressed and deployed straight from my Vivo Y35 using Acode, Termux, GitHub and Vercel.",
    cta: "Explore my builds",
  },

  work: {
    title: "Selected work.",
    blurb: "Android AI bridges, voice tools, and 3D web experiments. Every build ships live.",
    // SVG procedural covers keep the site razor-fast with zero broken images.
    projects: [
      {
        title: "Six-Eyes",
        kind: "Android AI + Web",
        note: "BANK-SAFE v2.1",
        href: "https://six-eyes-sandy.vercel.app",
        cover: "dashboard",
        text: "Android AI hand-tracking + minimal Accessibility overlay bridge paired with a Poofcam-style Web vanish cam.",
        accent: "#ffcf3f",
      },
      {
        title: "VoxFlow",
        kind: "Kotlin Voice AI",
        note: "BANK-SAFE v1.4.3",
        href: "https://voxflow-ai-snowy.vercel.app",
        cover: "terminal",
        text: "Native Kotlin AI voice-to-action Android bridge with floating dictation pill and Quick Settings kill switch.",
        accent: "#ffb37a",
      },
      {
        title: "3D & Canvas Experiments",
        kind: "Three.js & Games",
        note: "60fps WebGL2",
        href: "https://bharatpin-3d.vercel.app/",
        cover: "notes",
        text: "Three.js scenes, MapLibre 3D India navigation, PBR WebGL2 hunts and mobile-first HTML5 canvas games.",
        accent: "#ffc2d4",
      },
      {
        title: "Laundry Rush: Lost Phone",
        kind: "Three.js PBR Game",
        note: "11 .GLB",
        href: "https://laundryrush-sand.vercel.app",
        cover: "dashboard",
        text: "Mobile-first Three.js PBR 3D signal proximity hunter with custom swipe physics.",
        accent: "#a9c1ff",
      },
      {
        title: "TeamDots OS",
        kind: "Multi-Agent AI",
        note: "4 AI Agents",
        href: "https://teamdots-roan.vercel.app",
        cover: "terminal",
        text: "Multi-agent AI workspace featuring live voice debates, coworker personas, and CLI ops.",
        accent: "#9be7c4",
      },
      {
        title: "HyperVibe OS",
        kind: "Web Desktop OS",
        note: "60fps PWA",
        href: "https://hypervibe-os.vercel.app/",
        cover: "notes",
        text: "Browser desktop operating system with draggable window manager and studio polish.",
        accent: "#d9b8ff",
      },
    ],

    // Archived builds preserved cleanly from backup-old-portfolio
    archiveTitle: "All Archived Builds",
    archive: [
      { title: "Six-Eyes Repo", kind: "GitHub", href: "https://github.com/naimish-dev7/six-eyes", repo: "https://github.com/naimish-dev7/six-eyes" },
      { title: "VoxFlow Repo", kind: "GitHub", href: "https://github.com/naimish-dev7/voxflow-ai", repo: "https://github.com/naimish-dev7/voxflow-ai" },
      { title: "Devil Trolls", kind: "HTML5 Game", href: "https://itch.io" },
      { title: "Naimish Forwarding Agency", kind: "Logistics PWA", href: "https://naimishforwadingagency.vercel.app/", repo: "https://github.com/naimish-dev7/Naimish-forwarding-agency-" },
      { title: "Aegis Security & AI Suite", kind: "3D AI Suite", href: "https://aegis.silk.phi.vercel.app/", repo: "https://github.com/naimish-dev7/A.E.G.I.S" },
      { title: "Track365", kind: "Habit Grid", href: "https://track365.vercel.app/", repo: "https://github.com/naimish-dev7/Track365" },
      { title: "Guardian Camera Iota", kind: "Vision AI", href: "https://guardian-camera-iota.vercel.app/", repo: "https://github.com/naimish-dev7/guardian-camera" },
      { title: "ErlyTree Alarm", kind: "Wake PWA", href: "https://erlytree-alarm.vercel.app/", repo: "https://github.com/naimish-dev7/ErlyTree" },
      { title: "BharatPin 3D", kind: "MapLibre 3D", href: "https://bharatpin-3d.vercel.app/", repo: "https://github.com/naimish-dev7/bharatpin-3d" },
      { title: "Laundry Rush Repo", kind: "Three.js", href: "https://github.com/naimish-dev7/LAUNDRY-RUSH-LOST-PHONE", repo: "https://github.com/naimish-dev7/LAUNDRY-RUSH-LOST-PHONE" },
      { title: "AirThrow", kind: "WebRTC P2P", href: "https://airthorww.vercel.app", repo: "https://github.com/naimish-dev7/Airthrow-" },
      { title: "WeatherSphere 3D", kind: "3D Telemetry", href: "https://weather-sphere-ruddy.vercel.app", repo: "https://github.com/naimish-dev7/WeatherSphere3d" },
      { title: "TeamDots Repo", kind: "AI Studio", href: "https://github.com/naimish-dev7/TeamDots", repo: "https://github.com/naimish-dev7/TeamDots" },
    ],
  },

  experience: {
    label: "On-device stack & journey",
    title: "The Arsenal.",
    items: [
      {
        when: "Native Bridges",
        title: "Android & Kotlin Systems",
        org: "Six-Eyes & VoxFlow",
        summary: "Floating overlays, CameraX + GPU delegates, minimal Accessibility services, and Banking-Safe Quick Settings kill switches.",
        stack: ["Kotlin", "CameraX", "Capacitor", "GitHub Actions"],
      },
      {
        when: "Vision & AI",
        title: "Real-Time AI Pipelines",
        org: "Hand-tracking & Voice",
        summary: "MediaPipe hand landmarks, selfie segmentation, Poofcam-style background plates, voice-to-action dictation, and multi-agent debates.",
        stack: ["MediaPipe", "Gemini", "Groq", "Web Audio"],
      },
      {
        when: "3D & Games",
        title: "WebGL2 & Canvas Engines",
        org: "60fps Mobile-First",
        summary: "Three.js PBR scenes, procedural physics, MapLibre 3D navigation, and pixel-tight rage platformers like Devil Trolls.",
        stack: ["Three.js", "MapLibre GL", "HTML5 Canvas", "WebRTC"],
      },
      {
        when: "On-Device Ops",
        title: "Built From Acode & Termux",
        org: "Vivo Y35 · Zero Laptop",
        summary: "Every commit, WebP compression, CI release, and Vercel auto-deploy orchestrated straight from Android.",
        stack: ["Termux", "Acode", "Vercel", "Plain JS"],
      },
    ],
  },

  contact: {
    label: "Ground Zero · Get in touch",
    headline: ["Touchdown.", "Let's build."],
    email: "naimish.dev7@gmail.com",
    primary: { label: "GitHub @naimish-dev7", href: GITHUB },
    links: [
      { label: "GitHub", href: GITHUB },
      { label: "VoxFlow", href: "https://voxflow-ai-snowy.vercel.app" },
      { label: "Itch.io", href: "https://itch.io" },
    ],
  },

  // Matches Ravi's vibrant orange/cream mini-game contrast on the night strip
  character: {
    skin: "#d39a6c",
    eyes: "#f39a2e",
    hair: "#16181d",
    hoodie: "#ff5a2b",
    hoodieShade: "#d8431b",
    pants: "#2b303b",
    shoes: "#ffffff",
    cream: "#fff6e2",
  },
};
