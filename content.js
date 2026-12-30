/* ============================================================
   EVERYTHING ON THE WEBSITE IS IN THIS ONE FILE.
   Change the words between the quotes. Do not delete the quotes,
   the commas or the { } brackets.

   How to change something: read README.md next to this file.
   ============================================================ */

const SITE = {

  /* ---------- the top of the page ---------- */
  name: "Teja Vasupalli",
  role: "Developer and creator",
  location: "Visakhapatnam, India",
  intro: "I build games and Android apps that work offline, and I write about machine intelligence. Everything on this page runs on your own device: no account, no subscription, nothing to sign up for.",
  introShort: "Games and apps that work offline.",

  /* ---------- the two buttons at the top ---------- */
  contactWhatsApp: "919032675863",          /* country code + number, digits only */
  contactEmail: "teja.vision20@gmail.com",

  /* ---------- the games ---------- */
  gamesTitle: "Games",
  gamesIntro: "Playable in the browser on a phone or a laptop. Nothing to install.",
  games: [
    {
      name: "Nightshift",
      tagline: "Side-view survival shooter",
      description: "You hold a street while zombies come at you from both sides. Twenty levels, nineteen enemy types, four boss fights, three weapons. One HTML file, and the same file is the Android build.",
      image: "assets/nightshift.jpg",
      tags: ["Browser", "Android", "Offline"],
      links: [
        { label: "Play", href: "https://tejavision.github.io/nightshift/", primary: true },
        { label: "Source", href: "https://github.com/tejavision/nightshift" }
      ]
    },
    {
      name: "Zonefall: Arena Legends",
      tagline: "Top-down survival shooter",
      description: "120 missions across 23 arenas, AI bots that hunt you, a closing zone and three weapons with their own magazines. Drawn entirely in code, about 640 KB, plays offline.",
      image: "assets/zonefall.jpg",
      tags: ["Browser", "Offline"],
      links: [
        { label: "Play", href: "https://tejavision.github.io/Zonefall_Arena21/", primary: true },
        { label: "Source", href: "https://github.com/tejavision/Zonefall_Arena21" }
      ]
    },
    {
      name: "Fruit Storm",
      tagline: "Fruit-slicing arcade",
      description: "A landscape arcade game built for a thumb. 24 levels, combos, prisms to collect, bombs you must not cut, and an endless mode when you want to chase a score.",
      image: "assets/fruitstorm.jpg",
      tags: ["Browser", "Mobile", "Offline"],
      links: [
        { label: "Play", href: "https://tejavision.github.io/fruit-storm/", primary: true },
        { label: "Source", href: "https://github.com/tejavision/fruit-storm" }
      ]
    },
    {
      name: "Ridge Rush",
      tagline: "2D hill racer",
      description: "Hold the right side to drive, the left side to brake and reverse. Coins, fuel, jumps and a crash if you get greedy. Original art and physics, one file, no libraries.",
      image: "assets/ridgerush.jpg",
      tags: ["Browser", "Mobile", "Offline"],
      links: [
        { label: "Play", href: "https://tejavision.github.io/ridge-rush/", primary: true },
        { label: "Source", href: "https://github.com/tejavision/ridge-rush" }
      ]
    }
  ],

  /* ---------- the android apps ---------- */
  appsTitle: "Android apps",
  appsIntro: "Direct downloads. Android will ask once to allow installs from this source.",
  apps: [
    {
      name: "Squat Alarm",
      version: "6.5",
      description: "An alarm that will not stop until you do the exercises. When it rings it opens the front camera and counts your reps: squats, push-ups, jumping jacks, skipping, claps or a wall sit. Rings over the lock screen on Android 12 and newer.",
      links: [
        { label: "Download APK", href: "https://github.com/tejavision/SquatAlarm/releases/latest/download/PerfectAlarm-6.5.apk", primary: true },
        { label: "Source", href: "https://github.com/tejavision/SquatAlarm" }
      ]
    },
    {
      name: "SafeSlot",
      version: "2.3.1",
      description: "An offline password manager for people who do not want to learn a password manager. Encrypted on the phone, no account, no ads, no subscription, and no internet permission at all.",
      links: [
        { label: "Download APK", href: "https://github.com/tejavision/SafeSlot/releases/latest/download/SafeSlot-2.3.1-vc5-release.apk", primary: true },
        { label: "Source", href: "https://github.com/tejavision/SafeSlot" }
      ]
    },
    {
      name: "NutriLens",
      version: "",
      description: "A camera-based nutrition scanner. Point the phone at food and it reads what is on the plate. Built and running on Android, not published yet, so there is no download link here.",
      links: []
    }
  ],

  /* ---------- the book ---------- */
  writingTitle: "Writing",
  writing: {
    title: "The Age of Robotic Singularity",
    subtitle: "When Machines Begin to Think Beyond Humanity",
    description: "Eight short chapters on what actually changes when machine intelligence stops being a tool and starts setting its own direction. Written in plain language, free to read, no predictions it cannot support.",
    image: "assets/cover.jpg",
    meta: "Eight chapters · about 5,300 words · free",
    links: [
      { label: "Read the EPUB", href: "https://github.com/tejavision/the-age-of-robotic-singularity/raw/main/The-Age-of-Robotic-Singularity.epub", primary: true },
      { label: "Read the PDF", href: "https://github.com/tejavision/the-age-of-robotic-singularity/raw/main/The-Age-of-Robotic-Singularity-6x9.pdf" }
    ]
  },

  /* ---------- channels and profiles ---------- */
  elsewhereTitle: "Elsewhere",
  elsewhere: [
    { name: "YouTube", handle: "TEJESHX88", description: "Telugu cartoons and 3D explainers.", href: "https://www.youtube.com/@tejeshx88" },
    { name: "YouTube", handle: "360 Motion", description: "A second channel for explainer shorts.", href: "https://www.youtube.com/@360motion" },
    { name: "Instagram", handle: "@tejeshx88", description: "Apps, games and automation.", href: "https://www.instagram.com/tejeshx88/" },
    { name: "GitHub", handle: "tejavision", description: "Source for everything above.", href: "https://github.com/tejavision" }
  ],

  /* ---------- the bottom ---------- */
  contactTitle: "Get in touch",
  contactText: "The fastest way is WhatsApp. Email works too.",
  footerNote: "Built and maintained in Visakhapatnam, India."
};
