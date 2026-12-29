import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { ComicBurstBadge } from './ComicBurstBadge';
import { DecryptedText } from './reactbits/DecryptedText';
import { Magnet } from './reactbits/Magnet';
import { SplitText } from './reactbits/SplitText';
import { TiltedCard } from './reactbits/TiltedCard';

export function AboutSection() {
  const reducedMotion = Boolean(useReducedMotion());
  const [activeTraitId, setActiveTraitId] = useState<string>(portfolioData.traits[0].id);

  const activeTrait =
    portfolioData.traits.find((t) => t.id === activeTraitId) ?? portfolioData.traits[0];

  return (
    <section
      id="about"
      className="comic-paper-bg flex flex-1 items-center px-4 py-10 text-[#0b0e17] sm:px-8 lg:px-14"
    >
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Left: Origin Header + Hero Portrait Mini-Panel */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 250, damping: 24 }}
          className="space-y-5 lg:col-span-5"
        >
          <span className="comic-skew-tag inline-block border-2 border-[#0b0e17] bg-[#ed3d43] px-3 py-1 font-mono text-xs font-black uppercase tracking-[0.12em] text-white shadow-[3px_3px_0_#0b0e17]">
            {portfolioData.aboutSection.kicker}
          </span>

          <h1 className="font-display text-5xl uppercase italic leading-[0.94] tracking-tight text-[#0b0e17] sm:text-6xl">
            <SplitText text={portfolioData.aboutSection.titleLines[0]} stagger={0.025} />
            <span className="block text-[#2563eb]">
              <SplitText
                text={portfolioData.aboutSection.titleLines[1]}
                delay={0.14}
                stagger={0.025}
              />
            </span>
          </h1>

          {/* Comic Hero Character Card */}
          <TiltedCard rotateAmplitude={8} scaleOnHover={1.02}>
            <div className="comic-panel flex items-center gap-4 bg-[#0b0e17] p-4 text-white">
              <div className="relative h-28 w-24 shrink-0 overflow-hidden border-3 border-[#facc15] bg-[#1d4ed8]">
                <img
                  src={portfolioData.brand.heroImageSrc}
                  alt="Sujay H S portrait"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="min-w-0 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-xl uppercase italic text-[#facc15]">
                    PLAYER ONE
                  </span>
                  <ComicBurstBadge label="DEV!" bgColor="#ed3d43" textColor="#ffffff" className="h-9 w-16" />
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {portfolioData.aboutSection.highlights.map((badge) => (
                    <span
                      key={badge}
                      className="border border-white/25 bg-white/10 px-2 py-0.5 font-mono text-[10px] font-bold text-white"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </TiltedCard>
        </motion.div>

        {/* Right: Speech Bubble Story + Stack Panels + Pillar Switcher */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 250, damping: 24, delay: 0.06 }}
          className="space-y-5 lg:col-span-7"
        >
          {/* Bio Speech Panel */}
          <div className="comic-panel bg-white p-6">
            <p className="font-mono text-[11px] font-black uppercase tracking-[0.14em] text-[#2563eb]">
              ORIGIN STORY // CHAPTER 01
            </p>
            <p className="mt-2 text-lg font-bold leading-snug text-[#0b0e17] sm:text-xl">
              {portfolioData.aboutSection.lead}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#334155] sm:text-base">
              {portfolioData.aboutSection.body}
            </p>
          </div>

          {/* 3 Tech Stack Comic Boxes */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {portfolioData.aboutSection.stack.map((group, idx) => (
              <div
                key={group.label}
                className={`comic-panel-sm p-4 ${
                  idx === 0
                    ? 'bg-[#facc15] text-[#0b0e17]'
                    : idx === 1
                      ? 'bg-[#2563eb] text-white'
                      : 'bg-[#0b0e17] text-white'
                }`}
              >
                <p className="font-mono text-[10px] font-black tracking-[0.14em] opacity-85">
                  {group.label}
                </p>
                <p className="mt-1.5 text-xs font-bold leading-relaxed">
                  {group.items.join(' · ')}
                </p>
              </div>
            ))}
          </div>

          {/* Interactive Pillar Tabs */}
          <div
            className="grid grid-cols-1 gap-2.5 sm:grid-cols-3"
            role="tablist"
            aria-label="Engineering focus pillars"
          >
            {portfolioData.traits.map((trait) => {
              const selected = trait.id === activeTrait.id;
              return (
                <Magnet key={trait.id} strength={0.14} padding={12} className="w-full">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTraitId(trait.id)}
                    className={`w-full border-3 border-[#0b0e17] px-4 py-3 text-left font-mono text-[11px] font-black tracking-[0.08em] transition-transform hover:-translate-y-0.5 ${
                      selected
                        ? 'bg-[#ed3d43] text-white shadow-[4px_4px_0_#0b0e17]'
                        : 'bg-white text-[#0b0e17] shadow-[3px_3px_0_#0b0e17]'
                    }`}
                  >
                    {trait.label}
                  </button>
                </Magnet>
              );
            })}
          </div>

          {/* Active Pillar Dossier */}
          <motion.div
            key={activeTrait.id}
            initial={reducedMotion ? false : { opacity: 0, y: 10, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            className="comic-panel-crimson bg-[#0b0e17] p-5 text-white"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-2xl uppercase italic tracking-wide text-[#facc15]">
                {activeTrait.headline}
              </h2>
              <span className="border border-[#38bdf8] bg-[#38bdf8]/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#38bdf8]">
                <DecryptedText text={activeTrait.focusMetric} speed={18} triggerKey={activeTrait.id} />
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-200">{activeTrait.detail}</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
