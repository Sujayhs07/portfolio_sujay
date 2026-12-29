import { Disc, Lightning } from '@phosphor-icons/react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { portfolioData, type ShelfUniverse } from '../data/portfolioData';
import { ComicBurstBadge } from './ComicBurstBadge';
import { Magnet } from './reactbits/Magnet';
import { SplitText } from './reactbits/SplitText';
import { TiltedCard } from './reactbits/TiltedCard';

function ArcReactorComicIllustration({ active }: { active: boolean }) {
  return (
    <div className="relative flex h-56 items-center justify-center overflow-hidden border-3 border-[#0b0e17] bg-[#0b0e17]">
      <div aria-hidden="true" className="comic-speed-rays pointer-events-none absolute inset-0" />
      <motion.svg
        viewBox="0 0 180 180"
        className="relative z-10 h-44 w-44"
        animate={active ? { rotate: 360, scale: 1.08 } : { rotate: 0, scale: 1 }}
        transition={
          active
            ? { rotate: { duration: 4, repeat: Infinity, ease: 'linear' }, scale: { duration: 0.3 } }
            : { duration: 0.4 }
        }
      >
        <circle cx="90" cy="90" r="74" fill="#111827" stroke="#facc15" strokeWidth="4" />
        <circle
          cx="90"
          cy="90"
          r="58"
          fill="none"
          stroke={active ? '#38bdf8' : '#94a3b8'}
          strokeWidth="10"
          strokeDasharray="16 8"
        />
        <circle
          cx="90"
          cy="90"
          r="34"
          fill={active ? '#38bdf8' : '#1e3a8a'}
          stroke="#0b0e17"
          strokeWidth="4"
        />
        <polygon
          points="90,62 114,104 66,104"
          fill={active ? '#facc15' : '#e2e8f0'}
          stroke="#0b0e17"
          strokeWidth="3"
        />
      </motion.svg>
      <ComicBurstBadge
        label={active ? 'SURGE!' : 'MK-VII'}
        bgColor={active ? '#facc15' : '#ffffff'}
        className="absolute right-3 top-3 z-20 h-11 w-20"
      />
    </div>
  );
}

function Ps5DiscComicIllustration({ active }: { active: boolean }) {
  return (
    <div className="relative flex h-56 items-center justify-center overflow-hidden border-3 border-[#0b0e17] bg-[#0b0e17]">
      <div aria-hidden="true" className="comic-halftone-corner pointer-events-none absolute inset-0 opacity-40" />
      <motion.svg
        viewBox="0 0 180 180"
        className="relative z-10 h-44 w-44"
        animate={active ? { rotate: 360, y: -6 } : { rotate: 0, y: 0 }}
        transition={
          active
            ? { rotate: { duration: 1.6, repeat: Infinity, ease: 'linear' }, y: { duration: 0.25 } }
            : { duration: 0.35 }
        }
      >
        <circle cx="90" cy="90" r="72" fill="#e2e8f0" stroke="#0b0e17" strokeWidth="5" />
        <circle cx="90" cy="90" r="60" fill="#315dff" stroke="#0b0e17" strokeWidth="3" />
        <path d="M90 30 A60 60 0 0 1 148 104 L90 90 Z" fill="#38bdf8" opacity="0.7" />
        <circle cx="90" cy="90" r="24" fill="#faf6ea" stroke="#0b0e17" strokeWidth="4" />
        <circle cx="90" cy="90" r="10" fill="#0b0e17" />
      </motion.svg>
      <ComicBurstBadge
        label={active ? 'SPIN!' : 'DISC'}
        bgColor={active ? '#facc15' : '#38bdf8'}
        className="absolute right-3 top-3 z-20 h-11 w-20"
      />
    </div>
  );
}

export function ShelfSection() {
  const reducedMotion = Boolean(useReducedMotion());
  const [marvelSurge, setMarvelSurge] = useState(false);
  const [ps5Ejected, setPs5Ejected] = useState(false);

  const renderUniverse = (universe: ShelfUniverse) => {
    const isMarvel = universe.id === 'marvel';
    const isActive = isMarvel ? marvelSurge : ps5Ejected;
    const toggle = () => (isMarvel ? setMarvelSurge((v) => !v) : setPs5Ejected((v) => !v));

    return (
      <TiltedCard key={universe.id} rotateAmplitude={6} scaleOnHover={1.015}>
        <div
          className={`comic-panel-yellow flex h-full flex-col justify-between p-6 text-white ${
            universe.surface === 'crimson' ? 'comic-crimson-bg' : 'comic-cobalt-bg'
          }`}
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="border-2 border-[#0b0e17] bg-[#facc15] px-2.5 py-0.5 font-mono text-[11px] font-black uppercase text-[#0b0e17]">
                {universe.kicker}
              </span>
              <span className="font-mono text-[11px] font-bold uppercase text-white/90">
                {isActive ? 'ACTIVE BOOST' : 'STANDBY'}
              </span>
            </div>

            <h2 className="font-display text-4xl uppercase italic leading-[0.94] tracking-tight sm:text-5xl">
              <span className="block">{universe.titleLines[0]}</span>
              <span className="block">{universe.titleLines[1]}</span>
            </h2>

            {isMarvel ? (
              <ArcReactorComicIllustration active={isActive && !reducedMotion} />
            ) : (
              <Ps5DiscComicIllustration active={isActive && !reducedMotion} />
            )}

            <p className="border-2 border-[#0b0e17] bg-[#faf6ea] p-4 text-sm font-semibold leading-relaxed text-[#0b0e17] shadow-[4px_4px_0_#0b0e17]">
              {universe.description}
            </p>
          </div>

          <div className="mt-5 space-y-4 border-t-2 border-white/25 pt-4">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {universe.stats.map((stat) => (
                <div key={stat.label} className="border border-white/30 bg-black/25 px-3 py-2">
                  <p className="font-mono text-[10px] font-bold text-[#facc15]">{stat.label}</p>
                  <p className="mt-0.5 text-xs font-bold text-white">{stat.value}</p>
                </div>
              ))}
            </div>

            <Magnet strength={0.2}>
              <button
                type="button"
                onClick={toggle}
                className="inline-flex w-full items-center justify-center gap-2 border-3 border-[#0b0e17] bg-[#facc15] px-5 py-3 font-mono text-xs font-black uppercase tracking-[0.12em] text-[#0b0e17] shadow-[4px_4px_0_#0b0e17] transition-transform hover:-translate-y-0.5"
              >
                {isMarvel ? <Lightning size={16} weight="fill" /> : <Disc size={16} weight="fill" />}
                <span>
                  {isMarvel
                    ? isActive
                      ? 'STABILIZE ARC CORE'
                      : 'SURGE ARC CORE!'
                    : isActive
                      ? 'DOCK GAME DISC'
                      : 'EJECT & SPIN DISC!'}
                </span>
              </button>
            </Magnet>
          </div>
        </div>
      </TiltedCard>
    );
  };

  return (
    <section
      id="shelf"
      className="comic-noir-bg flex flex-1 items-center px-4 py-10 text-white sm:px-8 lg:px-14"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 250, damping: 24 }}
          className="space-y-3"
        >
          <span className="comic-skew-tag inline-block border-2 border-[#0b0e17] bg-[#facc15] px-3 py-1 font-mono text-xs font-black uppercase tracking-[0.14em] text-[#0b0e17] shadow-[3px_3px_0_#ed3d43]">
            {portfolioData.shelfSection.eyebrow}
          </span>
          <h1 className="font-display text-5xl uppercase italic leading-[0.94] tracking-tight text-white comic-title-shadow sm:text-6xl">
            <SplitText text={portfolioData.shelfSection.title} stagger={0.025} />
          </h1>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 gap-7 lg:grid-cols-2">
          {portfolioData.universes.map(renderUniverse)}
        </div>
      </div>
    </section>
  );
}
