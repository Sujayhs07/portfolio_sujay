export interface ProjectItem {
  id: string;
  code: string;
  category: string;
  titleLines: [string, string];
  summary: string;
  tags: string[];
  surface: 'obsidian' | 'cobalt' | 'crimson';
  year: string;
  role: string;
  deliverables: string[];
  challenge: string;
  outcome: string;
  artifactMode: 'monolith' | 'portal' | 'prism';
  accentHex: string;
}

export interface TraitItem {
  id: string;
  label: string;
  headline: string;
  detail: string;
  focusMetric: string;
  geometry: 'octahedron' | 'torusKnot' | 'icosahedron';
  accentHex: string;
}

export interface ShelfUniverse {
  id: 'marvel' | 'ps5';
  kicker: string;
  titleLines: [string, string];
  description: string;
  surface: 'crimson' | 'playstation';
  interactiveHint: string;
  stats: { label: string; value: string }[];
}

export const portfolioData = {
  brand: {
    markLetter: 'S',
    name: 'SUJAY H S',
    descriptor: 'CREATIVE PORTFOLIO / BUILT TO PLAY',
    heroEyebrow: 'INDEPENDENT CREATIVE / PORTFOLIO',
    heroWordmark: 'SUJAY H S',
    heroImageSrc: '/images/nano-suit-half.png',
    heroUnderArmorSrc: '/images/sujay-under-armor.png',
    synthesisReachPortraitSrc: '/images/sujay-explore-reach.png',
    synthesisPortraitSrc: '/images/sujay-explore.png',
    heroCtaLabel: 'Explore projects',
    faceToggleClosedLabel: 'Reveal face preview',
    faceToggleOpenLabel: 'Close HUD visor',
    year: '2026',
    footerTagline: 'SUJAY H S / BUILT FOR THE NEXT CHAPTER.',
    footerNote: 'INTERACTIVE 3D PORTFOLIO CONCEPT · 2026',
  },
  navLinks: [
    { id: 'work', label: 'WORK' },
    { id: 'about', label: 'ABOUT' },
    { id: 'shelf', label: 'PROJECT SHELF' },
    { id: 'contact', label: 'CONTACT' },
  ],
  signalStrip: {
    left: 'COMICS',
    center: 'CREATIVE CHAOS · GOOD STORIES · GREAT GAMES',
    right: 'CONTINUE?',
  },
  workSection: {
    eyebrow: 'SELECTED WORK / INTERACTIVE ARCHIVE',
    titleLines: ['BIG IDEAS.', 'BOLD WORLDS.'],
    subtitle:
      'Sample concept directions styled as an interactive 3D studio showcase. Swap in your real case studies anytime in src/data/portfolioData.ts.',
  },
  projects: [
    {
      id: 'origin-stories',
      code: '01 / BRAND WORLD',
      category: 'BRAND WORLD',
      titleLines: ['ORIGIN', 'STORIES'],
      summary: 'Building a visual identity with a hero-sized point of view.',
      tags: ['IDENTITY', 'ART DIRECTION'],
      surface: 'obsidian',
      year: '2025',
      role: 'Lead Creative Technologist',
      deliverables: ['3D Brand Monolith', 'Motion Design System', 'Launch Microsite'],
      challenge:
        'Turn a static editorial identity into a tactile world where every scroll and hover responds with physical weight.',
      outcome:
        'Delivered an interactive WebGL brand flagship with modular 3D shaders and a sharp typographic grid.',
      artifactMode: 'monolith',
      accentHex: '#ed3d43',
    },
    {
      id: 'next-gen-playground',
      code: '02 / DIGITAL',
      category: 'DIGITAL',
      titleLines: ['NEXT-GEN', 'PLAYGROUND'],
      summary: 'A digital experience designed to pull you into the action.',
      tags: ['WEB', 'EXPERIENCE'],
      surface: 'cobalt',
      year: '2025',
      role: 'Interactive UI & 3D Engineer',
      deliverables: ['WebGL Scene Graph', 'Spatial Audio Cues', 'Responsive HUD'],
      challenge:
        'Bridge console-grade HUD responsiveness with zero-lag browser rendering across desktop and mobile.',
      outcome:
        'Crafted a 60fps interactive spatial lobby with kinetic portals, tactile buttons, and live camera transitions.',
      artifactMode: 'portal',
      accentHex: '#315dff',
    },
    {
      id: 'after-hours',
      code: '03 / CAMPAIGN',
      category: 'CAMPAIGN',
      titleLines: ['AFTER', 'HOURS'],
      summary: 'A late-night campaign for people who never skip the credits.',
      tags: ['CAMPAIGN', 'MOTION'],
      surface: 'crimson',
      year: '2026',
      role: 'Art Director & Motion Developer',
      deliverables: ['3D Kinetic Teasers', 'Post-Credit Archive', 'Social Launch Kit'],
      challenge:
        'Capture the midnight excitement of comic premieres and disc launches in one continuous interactive story.',
      outcome:
        'Built a crimson-lit interactive campaign deck with real-time prism reflections and collector-card reveals.',
      artifactMode: 'prism',
      accentHex: '#ffd166',
    },
  ] satisfies ProjectItem[],
  aboutSection: {
    kicker: 'THE PERSON BEHIND PLAYER TWO',
    titleLines: ['ALWAYS', 'BUILDING.', 'ALWAYS PLAYING.'],
    lead: 'I love worlds with heart, heroes with a little edge, and interfaces that make every click feel like the start of an adventure.',
    body: 'This is where design craft meets fan energy: curious, hands-on, and always looking for the next story worth telling. From a first sketch to real-time 3D polish, I build ideas that feel larger than life.',
  },
  traits: [
    {
      id: 'story-first',
      label: 'STORY FIRST',
      headline: 'Narrative shapes every interaction.',
      detail:
        'Before writing a shader or laying out a grid, I map the pacing: opening hook, tension, reveal, and memorable payoff.',
      focusMetric: 'Concept -> Prototype -> Final Polish',
      geometry: 'octahedron',
      accentHex: '#ed3d43',
    },
    {
      id: 'detail-obsessed',
      label: 'DETAIL OBSESSED',
      headline: 'Micro-physics, lighting, and crisp type.',
      detail:
        'Specular rim lights, spring-damped UI states, and disciplined contrast turn ordinary screens into tactile objects.',
      focusMetric: 'Three.js PBR + Motion Physics',
      geometry: 'torusKnot',
      accentHex: '#315dff',
    },
    {
      id: 'co-op-friendly',
      label: 'CO-OP FRIENDLY',
      headline: 'Built for teams, shipped together.',
      detail:
        'Clean TypeScript architecture, reusable design tokens, and collaborative handoffs so designers and engineers move fast.',
      focusMetric: 'React + TypeScript + Design Systems',
      geometry: 'icosahedron',
      accentHex: '#10b981',
    },
  ] satisfies TraitItem[],
  shelfSection: {
    eyebrow: 'OFF THE CLOCK / ALWAYS ON THE RADAR',
    title: 'MY TWO INFINITE UNIVERSES.',
  },
  universes: [
    {
      id: 'marvel',
      kicker: 'THE COMIC-BOOK SIDE',
      titleLines: ['MARVEL', 'ENERGY.'],
      description:
        'Big-hearted heroes, impossible odds, and stories that make you believe in the comeback.',
      surface: 'crimson',
      interactiveHint: 'Drag to orbit the Arc Core · Click to surge power',
      stats: [
        { label: 'FAVORITE ERA', value: 'Invincible Iron Man / Spider-Verse' },
        { label: 'SIGNATURE ARTIFACT', value: 'Mk-VII Palladium Core' },
      ],
    },
    {
      id: 'ps5',
      kicker: 'THE LIVING ROOM SIDE',
      titleLines: ['PS5', 'DISC EDITION.'],
      description:
        'The ritual matters: choose the disc, make the space, press play, and disappear into another world.',
      surface: 'playstation',
      interactiveHint: 'Drag to inspect · Click to eject or spin the disc',
      stats: [
        { label: 'FAVORITE RITUAL', value: 'Physical Disc + Midnight Launch' },
        { label: 'SIGNATURE HARDWARE', value: 'DualSense Haptic Core' },
      ],
    },
  ] satisfies ShelfUniverse[],
  contactSection: {
    kicker: 'YOUR NEXT ISSUE STARTS HERE',
    titleLines: ['LET’S MAKE', 'SOMETHING', 'LEGENDARY.'],
    body: 'Got a project, a collaboration idea, or a favorite Marvel / PS5 recommendation? Open a channel below.',
    cardEyebrow: 'OPEN TRANSMISSION',
    cardTitle: 'LET’S TALK.',
    email: 'hello@sujayhs.design',
    ctaLabel: 'SEND A SIGNAL',
    socials: [
      { label: 'GITHUB', href: 'https://github.com' },
      { label: 'LINKEDIN', href: 'https://linkedin.com' },
      { label: 'DRIBBBLE', href: 'https://dribbble.com' },
    ],
  },
} as const;
