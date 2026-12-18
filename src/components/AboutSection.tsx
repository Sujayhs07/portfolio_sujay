import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { TraitPolyhedronCanvas } from './three/TraitPolyhedronCanvas';

export function AboutSection() {
  const reducedMotion = Boolean(useReducedMotion());
  const [activeTraitId, setActiveTraitId] = useState<string>(portfolioData.traits[1].id);

  const activeTrait =
    portfolioData.traits.find((t) => t.id === activeTraitId) ?? portfolioData.traits[0];

  return (
    <section
      id="about"
      className="flex flex-1 items-center bg-[#f4f2ec] px-4 py-16 text-[#0b101a] sm:px-8 lg:px-16"
    >
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Left: Headline + Interactive 3D Trait Core */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6 lg:col-span-5"
        >
          <p className="font-mono text-xs font-bold text-[#ed3d43]">
            {portfolioData.aboutSection.kicker}
          </p>
          <h1 className="text-4xl font-bold leading-[0.98] tracking-tight text-[#0b101a] sm:text-5xl">
            {portfolioData.aboutSection.titleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>

          <div className="relative h-64 w-full border border-[#0b101a]/15 bg-white/75">
            <TraitPolyhedronCanvas
              geometry={activeTrait.geometry}
              accentHex={activeTrait.accentHex}
              reducedMotion={reducedMotion}
            />
            <span className="pointer-events-none absolute bottom-2 left-2 z-10 bg-white/90 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#0b101a]">
              DRAG TO SPIN 3D CORE
            </span>
          </div>
        </motion.div>

        {/* Right: Story + Interactive Trait Switcher */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.42, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6 lg:col-span-7"
        >
          <p className="text-xl font-bold leading-snug text-[#0b101a] sm:text-2xl">
            {portfolioData.aboutSection.lead}
          </p>
          <p className="max-w-[65ch] text-base leading-relaxed text-[#4b5563]">
            {portfolioData.aboutSection.body}
          </p>

          <div
            className="grid grid-cols-1 gap-2.5 sm:grid-cols-3"
            role="tablist"
            aria-label="Creative principles"
          >
            {portfolioData.traits.map((trait) => {
              const selected = trait.id === activeTrait.id;
              return (
                <button
                  key={trait.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTraitId(trait.id)}
                  className={`px-4 py-3 text-left font-mono text-[11px] font-bold tracking-[0.1em] transition-all active:scale-[0.98] ${
                    selected
                      ? 'bg-[#315dff] text-white'
                      : 'bg-[#0b101a] text-white hover:bg-[#1a2234]'
                  }`}
                >
                  {trait.label}
                </button>
              );
            })}
          </div>

          <div className="border border-[#0b101a]/15 bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-[#0b101a]">{activeTrait.headline}</h2>
              <span className="font-mono text-[11px] font-semibold text-[#315dff]">
                {activeTrait.focusMetric}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#4b5563]">{activeTrait.detail}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
