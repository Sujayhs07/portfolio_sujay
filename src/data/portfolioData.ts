export interface ProjectItem {
  id: string;
  code: string;
  category: string;
  projectType: 'SELF PROJECT' | 'GROUP PROJECT' | 'HACKATHON GROUP';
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
  repoUrl: string;
  liveUrl?: string;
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
    descriptor: 'AI & FULL-STACK SOFTWARE ENGINEER',
    heroEyebrow: 'AI & FULL-STACK ENGINEER · PYTHON · TYPESCRIPT · THREE.JS',
    heroWordmark: 'SUJAY H S',
    heroImageSrc: '/images/sujay-hero.png',
    heroCtaLabel: 'Explore projects',
    availabilityLabel: 'Available for collaborations',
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
    eyebrow: 'SELECTED WORK / GITHUB REPOSITORIES',
    titleLines: ['SHIPPED SYSTEMS.', 'REAL IMPACT.'],
    subtitle:
      'Six AI, Web3, 3D vision, civic voice, and database applications engineered across solo builds and team collaborations.',
  },
  projects: [
    {
      id: 'finora-ai',
      code: '01 / AI & VOICE',
      category: 'AI & VOICE',
      projectType: 'GROUP PROJECT',
      titleLines: ['FINORA', 'AI VOICE'],
      summary:
        'Low-latency bilingual English & Hindi/Hinglish voice AI agent built with Murf Falcon TTS (55ms latency), LiveKit WebRTC, and Deepgram STT.',
      tags: ['MURF FALCON', 'LIVEKIT', 'TYPESCRIPT'],
      surface: 'obsidian',
      year: '2026',
      role: 'Team Contributor · Voice Agent & Frontend',
      deliverables: ['LiveKit Voice Pipeline', 'English + Hindi Escalation', 'Next.js Client UI'],
      challenge:
        'Deliver sub-150ms conversational voice responses with smooth human support escalation across English and Devanagari Hindi.',
      outcome:
        'Shipped Finora AI (Dia) with 55ms Murf Falcon TTS, 130ms time-to-first-audio, automatic language detection, and Vercel deployment.',
      artifactMode: 'portal',
      accentHex: '#315dff',
      repoUrl: 'https://github.com/Sujayhs07/MURF-AI',
      liveUrl: 'https://murf-ai-ashen.vercel.app',
    },
    {
      id: 'meridian-pay',
      code: '02 / WEB3 & 3D',
      category: 'WEB3 & 3D',
      projectType: 'SELF PROJECT',
      titleLines: ['MERIDIAN', 'PAY POS'],
      summary:
        'Chain-agnostic non-custodial USDC checkout and merchant POS terminal settled on Solana with Ethereum Sepolia Circle CCTP bridging.',
      tags: ['SOLANA PAY', 'CIRCLE CCTP', 'TYPESCRIPT'],
      surface: 'cobalt',
      year: '2026',
      role: 'Solo Builder · Full-Stack & Web3',
      deliverables: ['POS QR Terminal', 'Solana + Sepolia Verifier', 'Email Invoice Dispatch'],
      challenge:
        'Let merchants accept digital dollar payments across chains without custody risk, replay attacks, or slow settlement UX.',
      outcome:
        'Built Express + JWT backend with anti-replay verification, Phantom/Solflare/MetaMask checkout flows, and a live Vercel storefront.',
      artifactMode: 'prism',
      accentHex: '#38bdf8',
      repoUrl: 'https://github.com/Sujayhs07/merdian_pay',
      liveUrl: 'https://merdianpay.vercel.app',
    },
    {
      id: 'catalogcraft-ai',
      code: '03 / AI & VOICE',
      category: 'AI & VOICE',
      projectType: 'SELF PROJECT',
      titleLines: ['CATALOGCRAFT', 'AI STUDIO'],
      summary:
        'Enterprise retail copywriting platform using Dual-Engine Arbitration across Gemini 2.5 Flash Lite and Claude 3.5 Sonnet with 100-pt SEO scoring.',
      tags: ['FASTAPI', 'GEMINI + CLAUDE', 'REACT 19'],
      surface: 'crimson',
      year: '2026',
      role: 'Solo Architect · TCS Tech Day Prototype',
      deliverables: ['Multi-Model Arbiter', 'React 19 & Streamlit UIs', 'Batch CSV Pipeline'],
      challenge:
        'Eliminate inconsistent retail product descriptions by comparing multi-LLM candidates against strict brand and SEO quality rubrics.',
      outcome:
        'Delivered FastAPI + SQLite + React 19 production studio with Pandas batch processing, side-by-side arbitration, and deterministic fallback.',
      artifactMode: 'monolith',
      accentHex: '#ed3d43',
      repoUrl: 'https://github.com/Sujayhs07/AI-Retail-Product-Description-Generator',
    },
    {
      id: 'kisan-saathi',
      code: '04 / FULL-STACK',
      category: 'FULL-STACK',
      projectType: 'HACKATHON GROUP',
      titleLines: ['KISAN', 'SAATHI'],
      summary:
        'Bilingual Kannada-English voice-assisted platform helping farmers check welfare scheme eligibility, Bhoomi RTC readiness, and deadlines.',
      tags: ['KANNADA VOICE AI', 'POSTGRESQL', '25/25 TESTS'],
      surface: 'obsidian',
      year: '2026',
      role: 'Hackathon Co-Creator · 24-Hour Build',
      deliverables: ['Murf AI Kannada Voices', 'Deterministic Rules Engine', 'React + Express App'],
      challenge:
        'Remove middleman friction and PDF complexity for Karnataka farmers through reliable vernacular voice guidance and instant eligibility rules.',
      outcome:
        'Built in 24 hours with Deepgram STT, Murf Falcon Kannada TTS, PostgreSQL resilience, 25/25 passing integration tests, and live Vercel deploy.',
      artifactMode: 'portal',
      accentHex: '#10b981',
      repoUrl: 'https://github.com/Sujayhs07/Kisan_sathi_',
      liveUrl: 'https://kisansathi-frontend-tau.vercel.app',
    },
    {
      id: 'reconstruct-3d',
      code: '05 / WEB3 & 3D',
      category: 'WEB3 & 3D',
      projectType: 'SELF PROJECT',
      titleLines: ['RECONSTRUCT', '3D STUDIO'],
      summary:
        'End-to-end photogrammetry platform converting 2D image sets into interactive 3D meshes (PLY/OBJ/GLB) via SfM, COLMAP, OpenCV, and Three.js.',
      tags: ['THREE.JS', 'FASTAPI', 'OPENCV + OPEN3D'],
      surface: 'cobalt',
      year: '2026',
      role: 'Solo Creator · Vision & WebGL',
      deliverables: ['CPU Visual Hull + SfM', 'WebSocket Progress CLI', 'Three.js + AR Viewer'],
      challenge:
        'Run accessible 3D surface reconstruction from phone photos on standard 8 GB laptops without requiring proprietary NVIDIA CUDA GPUs.',
      outcome:
        'Implemented pure-CPU StereoSGBM/Visual Hull pipelines alongside Hugging Face AI 3D synthesis, SHA-256 frame QC, and +Y-up WebGL inspection.',
      artifactMode: 'prism',
      accentHex: '#ffd166',
      repoUrl: 'https://github.com/Sujayhs07/Reconstruct3D',
    },
    {
      id: 'stockvault-dbms',
      code: '06 / FULL-STACK',
      category: 'FULL-STACK',
      projectType: 'SELF PROJECT',
      titleLines: ['STOCKVAULT', 'DBMS APP'],
      summary:
        'Full-stack Share & Stock Market Investment Management System built with React, Node.js/Express, JWT RBAC, and MySQL 8 relational schemas.',
      tags: ['MYSQL 8', 'EXPRESS JWT', 'REACT DASHBOARD'],
      surface: 'crimson',
      year: '2026',
      role: 'Solo Developer · DBMS Mini-Project',
      deliverables: ['MySQL Normalized Schema', 'Buy/Sell & P&L Engine', 'Admin Panel & Watchlist'],
      challenge:
        'Model atomic stock transactions, portfolio P&L tracking, watchlists, and role-based admin controls cleanly on top of raw MySQL.',
      outcome:
        'Delivered end-to-end SQL schema (`stock_market.sql`), Express REST APIs, interactive portfolio charts, and responsive dark trading UI.',
      artifactMode: 'monolith',
      accentHex: '#34d399',
      repoUrl: 'https://github.com/Sujayhs07/STOCK_MARKET_DBMS_MINI_PROJECT',
    },
  ] satisfies ProjectItem[],
  aboutSection: {
    kicker: 'ABOUT ME · AI & FULL-STACK SOFTWARE ENGINEER',
    titleLines: ['ALWAYS LEARNING.', 'ALWAYS BUILDING.'],
    lead: 'Engineering AI voice agents, non-custodial Web3 rails, 3D photogrammetry, and SQL-backed web platforms.',
    body: 'Across solo prototypes and 24-hour hackathon team builds, I work hands-on with Python (FastAPI, OpenCV, Open3D, Gemini/Claude) and React/TypeScript/Three.js to ship fast, resilient, interactive software products.',
    highlights: ['6 Shipped Systems', '4 Solo + 2 Team Builds', 'Python + AI/ML', 'Full-Stack & 3D'],
    stack: [
      { label: 'LANGUAGES', items: ['Python', 'TypeScript', 'JavaScript', 'Java', 'C'] },
      { label: 'AI, 3D & WEB', items: ['FastAPI', 'React 19', 'Next.js', 'Three.js', 'OpenCV'] },
      { label: 'DATA & DEPLOY', items: ['PostgreSQL', 'MySQL', 'SQLite', 'Vercel', 'Docker'] },
    ],
  },
  traits: [
    {
      id: 'ai-python',
      label: 'AI & VOICE SYSTEMS',
      headline: 'Multi-model intelligence & real-time speech.',
      detail:
        'Built CatalogCraft AI (Gemini 2.5 + Claude 3.5 arbitration), Finora AI (55ms Murf Falcon + LiveKit), and Kisan Saathi bilingual Kannada farmer voice guidance.',
      focusMetric: 'FastAPI · Murf AI · Deepgram · LLMs',
      geometry: 'octahedron',
      accentHex: '#ed3d43',
    },
    {
      id: 'fullstack-db',
      label: 'FINTECH, VISION & SQL',
      headline: 'Production full-stack depth from WebGL to MySQL.',
      detail:
        'Engineered Meridian Pay (Solana + Circle CCTP USDC settlement), Reconstruct3D (SfM/COLMAP 3D scanning), and StockVault MySQL portfolio analytics.',
      focusMetric: 'TypeScript · Three.js · Open3D · SQL',
      geometry: 'torusKnot',
      accentHex: '#315dff',
    },
    {
      id: 'interactive-3d',
      label: 'INTERACTIVE 3D UX',
      headline: 'High-frame-rate WebGL and responsive UI craft.',
      detail:
        'Bringing spatial 3D interfaces, tactile motion physics, and disciplined frontend architecture together so complex AI and engineering tools feel effortless to explore.',
      focusMetric: 'Three.js · Motion · System Design',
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
    body: 'Open to software engineering internships, AI & full-stack roles, and technical collaborations. Open a channel below.',
    cardEyebrow: 'OPEN TRANSMISSION',
    cardTitle: 'LET’S TALK.',
    email: 'hssujay24@gmail.com',
    ctaLabel: 'SEND A SIGNAL',
    socials: [
      { label: 'GITHUB', href: 'https://github.com/Sujayhs07' },
      { label: 'LINKEDIN', href: 'https://www.linkedin.com/in/sujay-h-s/' },
      { label: 'EMAIL', href: 'mailto:hssujay24@gmail.com' },
    ],
  },
} as const;
