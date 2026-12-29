import {
  ArrowDownRight,
  ArrowsClockwise,
  ArrowUpRight,
  Lightning,
  PaperPlaneTilt,
} from '@phosphor-icons/react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import type { ThemeMode } from '../hooks/useTheme';
import { ComicBurstBadge } from './ComicBurstBadge';
import { ComicFlipCard } from './reactbits/ComicFlipCard';
import { DecryptedText } from './reactbits/DecryptedText';
import { Magnet } from './reactbits/Magnet';
import { SplitFlapText } from './reactbits/SplitFlapText';
import { SplitText } from './reactbits/SplitText';

interface HeroSectionProps {
  theme: ThemeMode;
  onExploreProjects: () => void;
  onOpenContact: () => void;
  onOpenAbout: () => void;
}

const DISPATCH_BOARDS = ['FULL-STACK', 'AI & VOICE', 'WEB3 & 3D', '6 REPOS LIVE'];

const MARVEL_POWER_STATS = [
  { label: 'AI & VOICE APPS', value: 95, color: '#06b6d4' },
  { label: 'FULL-STACK WEB', value: 92, color: '#ed3d43' },
  { label: '3D & HACKATHONS', value: 90, color: '#facc15' },
];

const CARD_BACK_HIGHLIGHTS = [
  '6 Live & Shipped Projects',
  'Python, React & TypeScript',
  'AI Voice & 3D Vision',
  '24-Hour Hackathon Builder',
  'Movies, Series & Tech Podcasts',
];

export function HeroSection({
  theme,
  onExploreProjects,
  onOpenContact,
  onOpenAbout,
}: HeroSectionProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const isLight = theme === 'light';
  const [cardFlipped, setCardFlipped] = useState(false);

  return (
    <section
      id="top"
      className="comic-noir-bg relative flex flex-1 w-full items-center overflow-hidden px-4 py-6 sm:px-8 sm:py-8 lg:px-14"
    >
      <div aria-hidden="true" className="comic-speed-rays pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-8">
        {/* Left: Cover Masthead + Speech Balloon */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, x: -24, scale: 0.98 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          className="space-y-4 sm:space-y-5 lg:col-span-7"
        >
          {/* Role & Availability Tags */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <span
              className={`comic-skew-tag inline-block border-3 border-black px-3 py-1 font-mono text-[11px] font-black uppercase tracking-wider sm:text-xs ${
                isLight
                  ? 'bg-white text-[#ed3d43] shadow-[-3px_3px_0_#06b6d4,4px_4px_0_#ed3d43]'
                  : 'bg-[#facc15] text-[#090d16] shadow-[4px_4px_0_#ed3d43]'
              }`}
            >
              PORTFOLIO · {portfolioData.brand.year}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 border-2 border-black px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider sm:px-3 sm:text-[11px] ${
                isLight
                  ? 'bg-[#090d16] text-[#38bdf8] shadow-[3px_3px_0_#06b6d4]'
                  : 'bg-[#111827] text-emerald-400 shadow-[3px_3px_0_#000]'
              }`}
            >
              <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
              {portfolioData.brand.availabilityLabel}
            </span>
          </div>

          {/* Giant SplitText Chromatic Comic Masthead */}
          <div>
            <h1
              className={`font-display text-5xl uppercase italic leading-[0.9] tracking-tight comic-title-shadow sm:text-7xl lg:text-[92px] ${
                isLight ? 'text-[#090d16]' : 'text-white'
              }`}
            >
              <SplitText text={portfolioData.brand.heroWordmark} delay={0.05} stagger={0.04} />
            </h1>

            {/* Prominent Mechanical Split-Flap Role Board */}
            <div
              className={`mt-3.5 inline-flex max-w-full items-center gap-2 border-3 border-black px-2.5 py-1.5 sm:mt-4 sm:gap-2.5 sm:px-3 sm:py-2 ${
                isLight
                  ? 'bg-white shadow-[-3px_3px_0_#06b6d4,5px_5px_0_#ed3d43]'
                  : 'bg-[#111827] shadow-[-3px_3px_0_#38bdf8,5px_5px_0_#ed3d43]'
              }`}
            >
              <Lightning
                size={16}
                weight="fill"
                className={`shrink-0 sm:size-[18px] ${isLight ? 'text-[#ed3d43]' : 'text-[#facc15]'}`}
              />
              <SplitFlapText
                words={DISPATCH_BOARDS}
                flipDuration={0.08}
                stagger={0.03}
                cycleDelay={3400}
                flipsPerChar={3}
                align="center"
                fontSize="clamp(13px, 3.6vw, 22px)"
                tileRadius={5}
                gap={3}
                padTo={12}
                tileColor="#090d16"
                textColor={isLight ? '#ffffff' : '#facc15'}
                depth={0.35}
                glare={0}
              />
            </div>

            <p
              className={`mt-3 font-mono text-[11px] font-bold tracking-[0.12em] sm:text-xs sm:tracking-[0.16em] ${
                isLight ? 'text-[#0284c7]' : 'text-[#38bdf8]'
              }`}
            >
              <DecryptedText text={portfolioData.brand.heroEyebrow} speed={16} />
            </p>
          </div>

          {/* Speech Balloon */}
          <div
            className={`spider-panel relative max-w-xl p-4 sm:p-5 ${
              isLight ? 'bg-white text-[#090d16]' : 'bg-[#111827] text-white'
            }`}
          >
            <p
              className={`font-mono text-[10px] font-black uppercase tracking-[0.14em] sm:text-[11px] ${
                isLight ? 'text-[#ed3d43]' : 'text-[#facc15]'
              }`}
            >
              QUICK INTRO // ABOUT ME
            </p>
            <p
              className={`mt-1.5 text-sm font-medium leading-relaxed sm:text-base ${
                isLight ? 'text-slate-700' : 'text-slate-100'
              }`}
            >
              {portfolioData.aboutSection.lead}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5 sm:gap-2">
              {portfolioData.aboutSection.highlights.map((badge) => (
                <span
                  key={badge}
                  className={`border-2 border-black px-2 py-0.5 font-mono text-[10px] font-extrabold sm:px-2.5 sm:text-[11px] ${
                    isLight
                      ? 'bg-slate-100 text-[#090d16]'
                      : 'bg-[#facc15] text-[#090d16]'
                  }`}
                >
                  {badge}
                </span>
              ))}
            </div>
            {/* Speech Tail */}
            <svg
              aria-hidden="true"
              viewBox="0 0 36 28"
              className="hidden lg:block absolute -right-8 top-10 h-7 w-9"
            >
              <polygon points="0,2 34,14 0,26" fill="#000000" />
              <polygon points="0,5 28,14 0,23" fill={isLight ? '#ffffff' : '#111827'} />
            </svg>
          </div>

          {/* Magnetic Comic Action Buttons */}
          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Magnet strength={0.25} className="w-full sm:w-auto">
              <button
                type="button"
                onClick={onExploreProjects}
                className={`group inline-flex w-full items-center justify-center gap-2.5 border-3 border-black bg-[#ed3d43] px-5 py-3.5 font-mono text-xs font-black uppercase tracking-[0.12em] text-white transition-transform hover:-translate-y-0.5 active:translate-y-0.5 sm:w-auto sm:px-6 ${
                  isLight
                    ? 'shadow-[-3px_3px_0_#06b6d4,5px_5px_0_#090d16]'
                    : 'shadow-[-3px_3px_0_#38bdf8,5px_5px_0_#facc15]'
                }`}
              >
                <span>EXPLORE 6 PROJECTS</span>
                <ArrowDownRight
                  size={17}
                  weight="bold"
                  className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </button>
            </Magnet>

            <Magnet strength={0.22} className="w-full sm:w-auto">
              <button
                type="button"
                onClick={onOpenContact}
                className={`inline-flex w-full items-center justify-center gap-2 border-3 px-5 py-3.5 font-mono text-xs font-black uppercase tracking-[0.12em] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 sm:w-auto ${
                  isLight
                    ? 'border-black bg-white text-[#090d16] shadow-[5px_5px_0_#06b6d4]'
                    : 'border-[#38bdf8] bg-[#090d16] text-white shadow-[5px_5px_0_#2563eb]'
                }`}
              >
                <PaperPlaneTilt
                  size={15}
                  weight="bold"
                  className={isLight ? 'text-[#ed3d43]' : 'text-[#facc15]'}
                />
                <span>CONTACT ME</span>
              </button>
            </Magnet>
          </div>
        </motion.div>

        {/* Right: Clean Tilted + Glare + 3D Flip Collector Card */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.92, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 240, damping: 22, delay: 0.08 }}
          className="mx-auto w-full max-w-[400px] sm:max-w-[430px] lg:col-span-5"
        >
          <ComicFlipCard
            flipped={cardFlipped}
            front={
              <div
                className={`flex flex-col justify-between border-4 border-black p-2 sm:p-2.5 ${
                  isLight
                    ? 'bg-white text-[#090d16] shadow-[-5px_5px_0_#06b6d4,8px_8px_0_#ed3d43]'
                    : 'bg-[#111827] text-white shadow-[-5px_5px_0_#38bdf8,8px_8px_0_#ed3d43]'
                }`}
              >
                {/* Top Card Header */}
                <div className="flex items-stretch justify-between border-3 border-black bg-[#ed3d43] text-white">
                  <div
                    className={`flex items-center gap-2 border-r-3 border-black px-2.5 py-1.5 ${
                      isLight ? 'bg-white text-[#090d16]' : 'bg-[#facc15] text-[#090d16]'
                    }`}
                  >
                    <span className="font-display text-lg leading-none tracking-tight">01</span>
                    <span className="font-mono text-[9px] font-black leading-tight uppercase">
                      DEV
                      <br />
                      2026
                    </span>
                  </div>
                  <div className="flex flex-1 items-center justify-between px-3 py-1">
                    <span className="font-display text-base uppercase italic tracking-wider text-white drop-shadow-[2px_2px_0_#000] sm:text-lg">
                      SUJAY H S
                    </span>
                    <button
                      type="button"
                      onClick={() => setCardFlipped(true)}
                      aria-label="Flip card to read About Me bio"
                      className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap border-2 border-black px-2.5 py-0.5 font-mono text-[10px] font-black transition-transform hover:-translate-y-0.5 ${
                        isLight ? 'bg-white text-[#090d16]' : 'bg-[#090d16] text-[#facc15]'
                      }`}
                    >
                      <ArrowsClockwise size={12} weight="bold" />
                      <span>FLIP</span>
                    </button>
                  </div>
                </div>

                {/* Artwork Window (clickable to flip, no HERO wording) */}
                <div
                  onClick={() => setCardFlipped(true)}
                  className={`relative mt-2 cursor-pointer overflow-hidden border-3 border-black sm:mt-2.5 ${
                    isLight ? 'bg-slate-100' : 'comic-cobalt-bg'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="comic-halftone-corner pointer-events-none absolute inset-0 opacity-70"
                  />

                  <img
                    src={portfolioData.brand.heroImageSrc}
                    alt="Sujay H S portrait"
                    className="relative z-10 mx-auto h-[285px] w-full object-cover object-top sm:h-[365px]"
                  />

                  {/* Top-Right Jagged Comic Burst */}
                  <ComicBurstBadge
                    label="6 REPOS!"
                    bgColor={isLight ? '#06b6d4' : '#facc15'}
                    textColor="#090d16"
                    className="absolute right-2 top-2 z-20 h-12 w-20 rotate-6 sm:h-14 sm:w-24"
                  />

                  {/* Bottom Nameplate */}
                  <div
                    className={`relative z-20 flex items-center justify-between gap-2 border-t-3 border-black px-3 py-2 ${
                      isLight ? 'bg-white text-[#090d16]' : 'bg-[#090d16] text-white'
                    }`}
                  >
                    <div className="min-w-0">
                      <p
                        className={`truncate font-mono text-[9px] font-bold tracking-[0.12em] ${
                          isLight ? 'text-[#ed3d43]' : 'text-[#38bdf8]'
                        }`}
                      >
                        PYTHON · TYPESCRIPT · AI
                      </p>
                      <p
                        className={`truncate font-display text-sm uppercase italic tracking-wide sm:text-base ${
                          isLight ? 'text-[#090d16]' : 'text-[#facc15]'
                        }`}
                      >
                        FULL-STACK &amp; AI ENGINEER
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setCardFlipped(true);
                      }}
                      className={`shrink-0 whitespace-nowrap border-2 border-black px-2 py-1 font-mono text-[10px] font-black transition-transform hover:-translate-y-0.5 sm:px-2.5 ${
                        isLight
                          ? 'bg-[#090d16] text-white'
                          : 'border-[#facc15] bg-[#facc15]/15 text-[#facc15]'
                      }`}
                    >
                      CLICK TO FLIP ↻
                    </button>
                  </div>
                </div>

                {/* Sarcastic AI & Arc Reactor Disclaimer inside Card Holder */}
                <div
                  className={`mt-2 border-2 border-black px-2.5 py-1.5 font-mono text-[10px] font-semibold leading-snug ${
                    isLight ? 'bg-slate-100 text-[#090d16]' : 'bg-[#090d16] text-slate-300'
                  }`}
                >
                  <span className={isLight ? 'font-black text-[#ed3d43]' : 'font-black text-[#facc15]'}>
                    REALITY CHECK:
                  </span>{' '}
                  AI-edited photo — sadly, I don&apos;t actually have a glowing Arc Reactor in my
                  chest (yet).
                </div>
              </div>
            }
            back={
              <div
                className={`flex h-full flex-col justify-between border-4 border-black p-3.5 sm:p-4 ${
                  isLight
                    ? 'bg-white text-[#090d16] shadow-[-5px_5px_0_#06b6d4,8px_8px_0_#ed3d43]'
                    : 'bg-[#090d16] text-white shadow-[-5px_5px_0_#ed3d43,8px_8px_0_#facc15]'
                }`}
              >
                <div onClick={() => setCardFlipped(false)} className="cursor-pointer space-y-2.5 sm:space-y-3">
                  <div
                    className={`flex items-center justify-between border-3 border-black px-3 py-2 ${
                      isLight ? 'bg-[#ed3d43] text-white' : 'bg-[#facc15] text-[#090d16]'
                    }`}
                  >
                    <div>
                      <p
                        className={`font-mono text-[9px] font-black tracking-[0.14em] ${
                          isLight ? 'text-white/95' : 'text-[#ed3d43]'
                        }`}
                      >
                        PROFILE SUMMARY // BACK
                      </p>
                      <h2 className="font-display text-lg uppercase italic leading-none sm:text-xl">
                        ABOUT ME (IN SIMPLE WORDS)
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setCardFlipped(false);
                      }}
                      aria-label="Flip card back to front portrait"
                      className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap border-2 border-black bg-[#090d16] px-2.5 py-1 font-mono text-[10px] font-black text-white transition-transform hover:-translate-y-0.5"
                    >
                      <ArrowsClockwise size={12} weight="bold" />
                      <span>FRONT</span>
                    </button>
                  </div>

                  <div
                    className={`border-2 p-3 sm:p-3.5 ${
                      isLight
                        ? 'border-black bg-slate-50 text-[#090d16]'
                        : 'border-[#38bdf8] bg-[#111827] text-slate-100'
                    }`}
                  >
                    <p className="text-xs font-medium leading-relaxed sm:text-sm">
                      Hi, I&apos;m{' '}
                      <strong className={isLight ? 'text-[#ed3d43]' : 'text-[#facc15]'}>
                        Sujay H S
                      </strong>
                      ! I build smart AI voice assistants, modern websites, and 3D web tools that
                      solve real-world problems. Whether working solo or in a 24-hour hackathon
                      team, I enjoy taking an idea from sketch to a fast, live app anyone can use.
                    </p>
                  </div>

                  <div
                    className={`space-y-2 border-2 p-2.5 sm:p-3 ${
                      isLight
                        ? 'border-black bg-white text-[#090d16]'
                        : 'border-white/15 bg-[#111827] text-white'
                    }`}
                  >
                    <p
                      className={`font-mono text-[10px] font-black tracking-[0.14em] ${
                        isLight ? 'text-[#0284c7]' : 'text-[#facc15]'
                      }`}
                    >
                      CORE STRENGTHS // WHAT I DO BEST
                    </p>
                    {MARVEL_POWER_STATS.map((stat) => (
                      <div key={stat.label} className="space-y-1">
                        <div className="flex items-center justify-between font-mono text-[10px] font-bold">
                          <span>{stat.label}</span>
                          <span
                            style={{
                              color: isLight && stat.color === '#facc15' ? '#090d16' : stat.color,
                            }}
                          >
                            {stat.value}/100
                          </span>
                        </div>
                        <div
                          className={`h-2 w-full border border-black ${
                            isLight ? 'bg-slate-200' : 'bg-[#060911]'
                          }`}
                        >
                          <div
                            className="h-full"
                            style={{ width: `${stat.value}%`, backgroundColor: stat.color }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {CARD_BACK_HIGHLIGHTS.map((item) => (
                      <span
                        key={item}
                        className={`border px-2 py-0.5 font-mono text-[9px] font-bold sm:text-[10px] ${
                          isLight
                            ? 'border-black bg-slate-100 text-[#090d16]'
                            : 'border-white/25 bg-[#161f33] text-slate-200'
                        }`}
                      >
                        ★ {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  className={`mt-2.5 flex items-center justify-between gap-2 border-t-2 pt-2.5 sm:mt-3 sm:pt-3 ${
                    isLight ? 'border-black/15' : 'border-white/20'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setCardFlipped(false)}
                    className={`whitespace-nowrap font-mono text-[10px] font-bold underline-offset-2 hover:underline ${
                      isLight ? 'text-slate-600' : 'text-slate-300'
                    }`}
                  >
                    FLIP TO FRONT ↻
                  </button>
                  <button
                    type="button"
                    onClick={onOpenAbout}
                    className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border-2 border-black bg-[#ed3d43] px-3 py-1.5 font-mono text-[10px] font-black uppercase text-white transition-transform hover:-translate-y-0.5 ${
                      isLight ? 'shadow-[3px_3px_0_#06b6d4]' : 'shadow-[3px_3px_0_#facc15]'
                    }`}
                  >
                    <span>FULL ABOUT PAGE</span>
                    <ArrowUpRight size={13} weight="bold" />
                  </button>
                </div>
              </div>
            }
          />
        </motion.div>
      </div>
    </section>
  );
}
