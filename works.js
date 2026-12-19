/* ─────────────────────────────────────────────────────────────
   THE WORK — one entry per piece.
   Adding a piece: drop <slug>.mp4 + <slug>-poster.jpg (or <slug>.jpg)
   into assets/media/, then append an object to PIECES below.
   Nothing else on the site needs touching.
   ───────────────────────────────────────────────────────────── */
window.WORKS = {
  updated: "18 December 2026",
  reel: {
    src: "assets/media/reel.mp4",
    poster: "assets/media/reel-poster.jpg",
    meta: "REEL 2026 · 0:18 · CUT FROM THE PIECES BELOW"
  },
  pieces: [
    {
      id: "kadak", title: "Kadak (spec ad)", category: "edit", kind: "video",
      src: "assets/media/kadak.mp4", poster: "assets/media/kadak-poster.jpg",
      ratio: "9:16", tools: ["Python", "ffmpeg"],
      meta: "Spec ad · invented brand · 0:21 · vertical",
      blurb: "A 21-second spec ad for an espresso bar that does not exist: pour, pull and beans cut to a hard beat, kinetic captions, warm filmic grade, original score and sound design. Made as a sample, not for a client.",
      note: "Kadak is an invented brand made up for this sample, not a client. Footage is free-licence stock; the cut, captions, grade, transitions and all sound are mine."
    },
    {
      id: "signal-loss", title: "Signal Loss", category: "motion", kind: "video",
      src: "assets/media/signal-loss.mp4", poster: "assets/media/signal-loss-poster.jpg",
      ratio: "9:16", featured: true,
      meta: "Motion design · instrument study · 0:20 · vertical",
      blurb: "A sonar study. Concentric range rings and a sweep, with the readouts a machine would show while it loses a lock: frame, depth, loss, all ticking under the type. Single words land on the beat until the end card."
    },
    {
      id: "kadak-bottle", title: "Kadak Bottle", category: "3d", kind: "image",
      src: "assets/media/kadak-bottle.jpg", ratio: "4:5", featured: true,
      tools: ["Blender", "Cycles", "Python"],
      meta: "Product visualisation · Blender · still",
      blurb: "The Kadak cold brew bottle as a product hero: glass and liquid with real wall thickness, a printed label built as a curved mesh with true UVs, wet asphalt with puddles, scattered beans, one warm back light and a cool edge.",
      note: "Everything in the shot was modelled, textured and lit here. It also replaces the stock insert in the Kadak ad."
    },
    /* ── featured ─────────────────────────────────────────── */
    {
      id: "roblox", title: "Cursed Voyage", category: "edit", kind: "video",
      src: "assets/media/roblox.mp4", poster: "assets/media/roblox-poster.jpg",
      ratio: "9:16", featured: true, tools: ["Premiere Pro", "After Effects"],
      meta: "Roblox campaign footage · captions & type · 0:09 · vertical · not a commissioned job",
      blurb: "A nine-second vertical cut built on supplied Roblox campaign footage: the hook lands in the first frame, captions punch with the action, and the payoff is held for exactly as long as it needs.",
      note: "Cut from supplied campaign footage for a per-view clipping programme. Not a commissioned job. The footage was supplied by the campaign; the edit, captions, sound and motion are mine.",
      breakdown: {
        type: "strip", src: "assets/media/strip-roblox.jpg",
        caption: "Six frames from the cut: hook, caption hit, punch-in, payoff."
      }
    },
    {
      id: "windmill", title: "Windmill River", category: "3d", kind: "image",
      src: "assets/media/windmill.jpg", ratio: "3:2", tools: ["Blender"],
      meta: "Environment · Blender · low-poly diorama",
      blurb: "A low-poly island with a working windmill and a river running through it. Modelled, textured and lit in Blender."
    },
    {
      id: "speaker", title: "Retro Speaker", category: "3d", kind: "image",
      src: "assets/media/speaker.jpg", ratio: "3:2", tools: ["Blender"],
      meta: "Product render · Blender · studio lighting",
      blurb: "A catalogue-style product render: modelled from reference, materials and a three-light studio rig built to read clean at any size."
    },
    {
      id: "bust", title: "Character Bust", category: "3d", kind: "image",
      src: "assets/media/bust.jpg", ratio: "16:9", tools: ["Blender"],
      meta: "Character study · Blender",
      blurb: "A stylised low-poly bust: hand-built mesh, painted materials, a three-point light rig."
    },
    {
      id: "props", title: "Game Props", category: "3d", kind: "image",
      src: "assets/media/props.jpg", ratio: "3:2", tools: ["Blender"],
      meta: "Props · Blender · shared material set",
      blurb: "A crate, a barrel and a lantern built as one game-ready prop set with a shared material library."
    },
    {
      id: "interior-living", title: "Living & Dining", category: "3d", kind: "image",
      src: "assets/media/interior-000.jpg", ratio: "3:2", tools: ["Blender"],
      meta: "Interior concept · Blender · assisted render",
      blurb: "Room composition, material selection, lighting and render for a living and dining space. Concept visualisation, not a photograph."
    },
    {
      id: "interior-bedroom", title: "Bedroom Concept", category: "3d", kind: "image",
      src: "assets/media/interior-001.jpg", ratio: "3:2", tools: ["Blender"],
      meta: "Interior concept · Blender · assisted render",
      blurb: "A bedroom concept built around one palette: warm timber, soft textiles, low contrast light."
    },
    {
      id: "interior-kitchen", title: "Kitchen Concept", category: "3d", kind: "image",
      src: "assets/media/interior-002.jpg", ratio: "3:2", tools: ["Blender"],
      meta: "Interior concept · Blender · assisted render",
      blurb: "A galley kitchen concept: green cabinetry, warm worktop, daylight through the far window."
    },
    {
      id: "interior-lounge", title: "Lounge Concept", category: "3d", kind: "image",
      src: "assets/media/interior-003.jpg", ratio: "3:2", tools: ["Blender"],
      meta: "Interior concept · Blender · assisted render",
      blurb: "A lounge concept with a curved sofa and a lit cove ceiling, set up to test how the room reads at eye level."
    },
    {
      id: "armillary", title: "Armillary", category: "3d", kind: "image",
      src: "assets/media/armillary.jpg", ratio: "4:5",
      tools: ["Blender", "Cycles", "Python"],
      meta: "3D render · procedural brass · still",
      blurb: "A brass armillary cut out of a dark room by one hard light, a warm core glowing at its centre. Four nested rings with riveted bands and tick marks, anisotropic metal with noise-driven roughness, three-light rig, shallow depth of field."
    },
    {
      id: "web-lohavira", title: "Lohavira", category: "web", kind: "site",
      href: "web/lohavira/", poster: "assets/media/web-lohavira.jpg", ratio: "16:9",
      tools: ["HTML", "CSS", "JavaScript"],
      meta: "Demo website · strength studio · Kanpur",
      blurb: "A strength and conditioning studio site: programmes, timetable, coaches and a free-trial sign-up flow, with a motion layer that reacts to scroll.",
      note: "Demo site, not client work. Lohavira is an invented brand; the forms are mock-ups and do not send or book anything."
    },
    {
      id: "web-bhunno", title: "Bhunno", category: "web", kind: "site",
      href: "web/bhunno/", poster: "assets/media/web-bhunno.jpg", ratio: "16:9",
      tools: ["HTML", "CSS", "JavaScript"],
      meta: "Demo website · restaurant & terrace · Kanpur",
      blurb: "A restaurant and terrace site built around the menu, private dining and table requests, with a warm room-at-night palette.",
      note: "Demo site, not client work. Bhunno is an invented brand; the forms are mock-ups and do not send or book anything."
    },
    {
      id: "web-aalind", title: "Aalind Studio", category: "web", kind: "site",
      href: "web/aalind-studio/", poster: "assets/media/web-aalind.jpg", ratio: "16:9",
      tools: ["HTML", "CSS", "JavaScript"],
      meta: "Demo website · architecture & interiors · Kanpur",
      blurb: "An architecture and interiors site built around a project gallery and a four-stage process, with a bone and cobalt palette.",
      note: "Demo site, not client work. Aalind Studio is an invented brand; the forms are mock-ups and do not send or book anything."
    },
    {
      id: "web-chhaon", title: "Chhaon", category: "web", kind: "site",
      href: "web/chhaon/", poster: "assets/media/web-chhaon.jpg", ratio: "16:9",
      tools: ["HTML", "CSS", "JavaScript"],
      meta: "Demo website · car & two-wheeler detailing · Kanpur",
      blurb: "A detailing site with an interactive paint comparison, priced packages and a vehicle enquiry form, built to sell a premium service in one scroll.",
      note: "Demo site, not client work. Chhaon is an invented brand; the forms are mock-ups and do not send or book anything."
    },
    {
      id: "web-shikshavira", title: "Shikshavira", category: "web", kind: "site",
      href: "web/shikshavira/", poster: "assets/media/web-shikshavira.jpg", ratio: "16:9",
      tools: ["HTML", "CSS", "JavaScript"],
      meta: "Demo website · JEE and NEET coaching · Kanpur",
      blurb: "A coaching institute site that sells the test series rather than a topper: batch sizes, the week hour by hour, how the Sunday paper is set and marked, and a diagnostic-test booking flow.",
      note: "Demo site, not client work. Shikshavira is an invented brand; the forms are mock-ups and do not send or book anything."
    }
  ]
};
