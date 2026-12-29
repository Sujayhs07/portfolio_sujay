import { ArrowDownRight, Lightning, PaperPlaneTilt } from '@phosphor-icons/react';
import { motion, useReducedMotion } from 'motion/react';
import { portfolioData } from '../data/portfolioData';
import { ComicBurstBadge } from './ComicBurstBadge';
import { DecryptedText } from './reactbits/DecryptedText';
import { Magnet } from './reactbits/Magnet';
import { RotatingText } from './reactbits/RotatingText';
import { SplitText } from './reactbits/SplitText';
import { TiltedCard } from './reactbits/TiltedCard';

interface HeroSectionProps {
  onExploreProjects: () => void;
  onOpenContact: () => void;
}

const ROLE_ROTATIONS = [
  'AI & VOICE ENGINEER',
  'FULL-STACK ARCHITECT',
  'WEB3 & 3D BUILDER',
  'PYTHON & TYPESCRIPT',
];

export function HeroSection({ onExploreProjects, onOpenContact }: HeroSectionProps) {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <section
      id="top"
      className="comic-noir-bg relative flex flex-1 w-full items-center overflow-hidden px-4 py-6 text-white sm:px-8 lg:px-14"
    >
      {/* Subtle Comic Speed Rays Behind Cover */}
      <div aria-hidden="true" className="comic-speed-rays pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Left: Comic Cover Masthead + Speech Balloon */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, x: -24, scale: 0.98 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          className="space-y-5 lg:col-span-7"
        >
          {/* Issue Corner Stamp + Rotating Role Tag */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="comic-skew-tag inline-block border-3 border-[#0b0e17] bg-[#facc15] px-3 py-1 font-mono text-xs font-black uppercase tracking-wider text-[#0b0e17] shadow-[4px_4px_0_#ed3d43]">
              ISSUE #01 · {portfolioData.brand.year}
            </span>
            <span className="inline-flex items-center gap-2 border-2 border-white/80 bg-[#2563eb] px-3 py-1 font-mono text-xs font-bold tracking-wider text-white shadow-[3px_3px_0_#0b0e17]">
              <Lightning size={14} weight="fill" className="text-[#facc15]" />
              <RotatingText texts={ROLE_ROTATIONS} />
            </span>
          </div>

          {/* Giant SplitText Comic Masthead */}
          <div>
            <h1 className="font-display text-6xl uppercase italic leading-[0.9] tracking-tight text-white comic-title-shadow sm:text-7xl lg:text-[92px]">
              <SplitText text={portfolioData.brand.heroWordmark} delay={0.05} stagger={0.04} />
            </h1>
            <p className="mt-3 font-mono text-xs font-bold tracking-[0.16em] text-[#38bdf8]">
              <DecryptedText text={portfolioData.brand.heroEyebrow} speed={18} />
            </p>
          </div>

          {/* Comic Speech Bubble with Tail */}
          <div className="relative max-w-xl border-3 border-[#0b0e17] bg-[#faf6ea] p-5 text-[#0b0e17] shadow-[7px_7px_0_#ed3d43]">
            <p className="font-mono text-[11px] font-black uppercase tracking-[0.14em] text-[#ed3d43]">
              ORIGIN BRIEF // PLAYER ONE
            </p>
            <p className="mt-1.5 text-sm font-semibold leading-relaxed sm:text-base">
              {portfolioData.aboutSection.lead}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {portfolioData.aboutSection.highlights.map((badge) => (
                <span
                  key={badge}
                  className="border-2 border-[#0b0e17] bg-[#facc15] px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-[#0b0e17]"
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
              <polygon points="0,2 34,14 0,26" fill="#0b0e17" />
              <polygon points="0,5 28,14 0,23" fill="#faf6ea" />
            </svg>
          </div>

          {/* Magnetic Comic Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Magnet strength={0.25}>
              <button
                type="button"
                onClick={onExploreProjects}
                className="group inline-flex items-center gap-2.5 border-3 border-[#0b0e17] bg-[#ed3d43] px-6 py-3.5 font-mono text-xs font-black uppercase tracking-[0.12em] text-white shadow-[5px_5px_0_#facc15] transition-transform hover:-translate-y-0.5 active:translate-y-0.5"
              >
                <span>SMASH INTO 6 PROJECTS</span>
                <ArrowDownRight
                  size={17}
                  weight="bold"
                  className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </button>
            </Magnet>

            <Magnet strength={0.22}>
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center gap-2 border-3 border-[#0b0e17] bg-white px-5 py-3.5 font-mono text-xs font-black uppercase tracking-[0.12em] text-[#0b0e17] shadow-[5px_5px_0_#2563eb] transition-transform hover:-translate-y-0.5 active:translate-y-0.5"
              >
                <PaperPlaneTilt size={15} weight="bold" />
                <span>OPEN TRANSMISSION</span>
              </button>
            </Magnet>
          </div>
        </motion.div>

        {/* Right: Comic Cover Framed Portrait (TiltedCard) */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.9, rotate: 3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 240, damping: 22, delay: 0.08 }}
          className="mx-auto w-full max-w-[430px] lg:col-span-5"
        >
          <TiltedCard rotateAmplitude={10} scaleOnHover={1.03}>
            <div className="relative border-4 border-[#0b0e17] bg-[#faf6ea] p-3 text-[#0b0e17] shadow-[10px_10px_0_#ed3d43]">
              {/* Top Cover Barcode / Issue Header */}
              <div className="flex items-center justify-between border-b-3 border-[#0b0e17] pb-2">
                <div className="flex items-center gap-2">
                  <span className="border-2 border-[#0b0e17] bg-[#ed3d43] px-2 py-0.5 font-mono text-[11px] font-black text-white">
                    25¢
                  </span>
                  <span className="font-mono text-[11px] font-black uppercase tracking-wider">
                    SUJAY COMICS
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold text-emerald-700">
                  <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                  {portfolioData.brand.availabilityLabel}
                </span>
              </div>

              {/* Portrait Frame with Halftone + Speed Backdrop */}
              <div className="comic-cobalt-bg relative mt-2.5 overflow-hidden border-3 border-[#0b0e17]">
                <div
                  aria-hidden="true"
                  className="comic-halftone-corner pointer-events-none absolute inset-0 opacity-40"
                />
                <img
                  src={portfolioData.brand.heroImageSrc}
                  alt="Sujay H S comic cover portrait"
                  className="relative z-10 mx-auto h-[320px] w-full object-cover object-top sm:h-[370px]"
                />

                {/* Top-Right Jagged Comic Burst */}
                <ComicBurstBadge
                  label="POW!"
                  bgColor="#facc15"
                  className="absolute right-2 top-2 z-20 h-14 w-24 rotate-6"
                />

                {/* Bottom Comic Caption Banner */}
                <div className="relative z-20 flex items-center justify-between border-t-3 border-[#0b0e17] bg-[#facc15] px-3 py-2">
                  <span className="font-display text-sm uppercase tracking-wider text-[#0b0e17]">
                    FEATURING: SUJAY H S
                  </span>
                  <span className="font-mono text-[10px] font-black text-[#ed3d43]">
                    6 LIVE REPOS ★
                  </span>
                </div>
              </div>
            </div>
          </TiltedCard>
        </motion.div>
      </div>
    </section>
  );
}
