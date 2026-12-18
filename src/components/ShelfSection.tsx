import { Sparkle } from '@phosphor-icons/react';
import { motion, useReducedMotion } from 'motion/react';
import { useCallback, useState } from 'react';
import { portfolioData, type ShelfUniverse } from '../data/portfolioData';
import { ShelfArtifactCanvas } from './three/ShelfArtifactCanvas';

export function ShelfSection() {
  const reducedMotion = Boolean(useReducedMotion());
  const [marvelSurge, setMarvelSurge] = useState(false);
  const [ps5Ejected, setPs5Ejected] = useState(false);

  const toggleMarvel = useCallback(() => {
    setMarvelSurge((prev) => !prev);
  }, []);

  const togglePs5 = useCallback(() => {
    setPs5Ejected((prev) => !prev);
  }, []);

  const renderUniverseCard = (universe: ShelfUniverse) => {
    const isMarvel = universe.id === 'marvel';
    const isActive = isMarvel ? marvelSurge : ps5Ejected;
    const onTrigger = isMarvel ? toggleMarvel : togglePs5;

    return (
      <div
        key={universe.id}
        className={`grid grid-cols-1 overflow-hidden sm:grid-cols-12 ${
          universe.surface === 'crimson' ? 'bg-[#ed3d43] text-white' : 'bg-[#1937a8] text-white'
        }`}
      >
        <div className="flex flex-col justify-between p-7 sm:col-span-7">
          <div className="space-y-4">
            <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-white/85">
              {universe.kicker}
            </p>
            <h3 className="text-3xl font-bold leading-[0.98] tracking-tight sm:text-[38px]">
              <span className="block">{universe.titleLines[0]}</span>
              <span className="block">{universe.titleLines[1]}</span>
            </h3>
            <p className="text-[15px] leading-relaxed text-white/95">{universe.description}</p>
          </div>

          <div className="mt-6 space-y-4 border-t border-white/20 pt-4">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {universe.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-mono text-[10px] text-white/75">{stat.label}</p>
                  <p className="text-xs font-bold text-white">{stat.value}</p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={onTrigger}
              className="inline-flex items-center gap-2 border border-white/40 bg-[#080b12]/35 px-4 py-2 font-mono text-xs font-semibold text-white transition-all hover:bg-[#080b12]/60 active:scale-[0.98]"
            >
              <Sparkle size={14} weight="bold" />
              <span className="whitespace-nowrap">
                {isMarvel
                  ? isActive
                    ? 'Stabilize Arc Core'
                    : 'Surge Arc Core'
                  : isActive
                    ? 'Dock Game Disc'
                    : 'Eject & Spin Disc'}
              </span>
            </button>
          </div>
        </div>

        <div className="relative min-h-[240px] bg-[#080b12]/25 sm:col-span-5">
          <ShelfArtifactCanvas
            mode={universe.id}
            activeBoost={isActive}
            reducedMotion={reducedMotion}
            onArtifactTrigger={onTrigger}
          />
          <span className="pointer-events-none absolute bottom-3 left-3 right-3 text-center font-mono text-[10px] text-white/80">
            {universe.interactiveHint}
          </span>
        </div>
      </div>
    );
  };

  return (
    <section
      id="shelf"
      className="flex flex-1 items-center bg-[#080b12] px-4 py-16 text-white sm:px-8 lg:px-16"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-3"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#b8c7ff]">
            {portfolioData.shelfSection.eyebrow}
          </p>
          <h1 className="text-4xl font-bold leading-none tracking-tight text-white sm:text-5xl">
            {portfolioData.shelfSection.title}
          </h1>
        </motion.div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2"
        >
          {portfolioData.universes.map(renderUniverseCard)}
        </motion.div>
      </div>
    </section>
  );
}
