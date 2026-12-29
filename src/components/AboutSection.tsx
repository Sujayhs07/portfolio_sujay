import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import type { ThemeMode } from '../hooks/useTheme';
import { ComicBurstBadge } from './ComicBurstBadge';
import { DecryptedText } from './reactbits/DecryptedText';
import { Magnet } from './reactbits/Magnet';
import { SplitText } from './reactbits/SplitText';
import { TiltedCard } from './reactbits/TiltedCard';

interface AboutSectionProps {
  theme: ThemeMode;
}

export function AboutSection({ theme }: AboutSectionProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const [activeTraitId, setActiveTraitId] = useState<string>(portfolioData.traits[0].id);
  const isLight = theme === 'light';

  const activeTrait =
    portfolioData.traits.find((t) => t.id === activeTraitId) ?? portfolioData.traits[0];

  return (
    <section
      id="about"
      className="comic-noir-bg flex flex-1 items-center px-4 py-7 sm:px-8 sm:py-10 lg:px-14"
    >
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-8">
        {/* Left: Origin Header + Hero Portrait Mini-Panel */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 250, damping: 24 }}
          className="space-y-4 sm:space-y-5 lg:col-span-5"
        >
          <span
            className={`comic-skew-tag inline-block border-2 border-black px-3 py-1 font-mono text-[11px] font-black uppercase tracking-[0.12em] sm:text-xs ${
              isLight
                ? 'bg-white text-[#ed3d43] shadow-[-3px_3px_0_#06b6d4,3px_3px_0_#ed3d43]'
                : 'bg-[#ed3d43] text-white shadow-[3px_3px_0_#facc15]'
            }`}
          >
            {portfolioData.aboutSection.kicker}
          </span>

          <h1 className="font-display text-4xl uppercase italic leading-[0.94] tracking-tight sm:text-5xl lg:text-6xl">
            <span className={`block comic-title-shadow ${isLight ? 'text-[#090d16]' : 'text-white'}`}>
              <SplitText text={portfolioData.aboutSection.titleLines[0]} stagger={0.025} />
            </span>
            <span
              className={`block comic-title-shadow-accent ${
                isLight ? 'text-[#ed3d43]' : 'text-[#facc15]'
              }`}
            >
              <SplitText
                text={portfolioData.aboutSection.titleLines[1]}
                delay={0.14}
                stagger={0.025}
              />
            </span>
          </h1>

          {/* Character Card */}
          <TiltedCard rotateAmplitude={8} scaleOnHover={1.02}>
            <div
              className={`spider-panel flex items-center gap-4 p-4 ${
                isLight ? 'bg-white text-[#090d16]' : 'bg-[#111827] text-white'
              }`}
            >
              <div
                className={`relative h-28 w-24 shrink-0 overflow-hidden border-3 border-black ${
                  isLight ? 'bg-slate-100' : 'bg-[#1d4ed8]'
                }`}
              >
                <img
                  src={portfolioData.brand.heroImageSrc}
                  alt="Sujay H S portrait"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="min-w-0 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-display text-xl uppercase italic ${
                      isLight ? 'text-[#090d16]' : 'text-[#facc15]'
                    }`}
                  >
                    PLAYER ONE
                  </span>
                  <ComicBurstBadge
                    label="DEV!"
                    bgColor={isLight ? '#06b6d4' : '#ed3d43'}
                    textColor={isLight ? '#090d16' : '#ffffff'}
                    className="h-9 w-16"
                  />
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {portfolioData.aboutSection.highlights.map((badge) => (
                    <span
                      key={badge}
                      className={`border px-2 py-0.5 font-mono text-[10px] font-bold ${
                        isLight
                          ? 'border-black bg-slate-100 text-[#090d16]'
                          : 'border-[#38bdf8]/40 bg-[#090d16] text-[#38bdf8]'
                      }`}
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </TiltedCard>
        </motion.div>

        {/* Right: Story Panel + Stack Panels + Pillar Switcher */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 250, damping: 24, delay: 0.06 }}
          className="space-y-5 lg:col-span-7"
        >
          <div
            className={`spider-panel-cyan p-6 ${
              isLight ? 'bg-white text-[#0b0e17]' : 'bg-[#111827] text-white'
            }`}
          >
            <p
              className={`font-mono text-[11px] font-black uppercase tracking-[0.14em] ${
                isLight ? 'text-[#2563eb]' : 'text-[#38bdf8]'
              }`}
            >
              ORIGIN STORY // CHAPTER 01
            </p>
            <p className="mt-2 text-lg font-bold leading-snug sm:text-xl">
              {portfolioData.aboutSection.lead}
            </p>
            <p
              className={`mt-2 text-sm leading-relaxed sm:text-base ${
                isLight ? 'text-[#334155]' : 'text-slate-300'
              }`}
            >
              {portfolioData.aboutSection.body}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {portfolioData.aboutSection.stack.map((group, idx) => (
              <div
                key={group.label}
                className={`border-3 border-black p-4 shadow-[4px_4px_0_#000] ${
                  isLight
                    ? idx === 0
                      ? 'bg-white text-[#090d16]'
                      : idx === 1
                        ? 'bg-[#090d16] text-white'
                        : 'bg-[#b91c22] text-white'
                    : idx === 0
                      ? 'bg-[#facc15] text-[#090d16]'
                      : idx === 1
                        ? 'bg-[#2563eb] text-white'
                        : 'bg-[#b91c22] text-white'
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
                    className={`w-full border-2 px-4 py-3 text-left font-mono text-[11px] font-black tracking-[0.08em] transition-transform hover:-translate-y-0.5 ${
                      selected
                        ? 'border-black bg-[#ed3d43] text-white shadow-[-2px_2px_0_#38bdf8,4px_4px_0_#facc15]'
                        : isLight
                          ? 'border-black bg-white text-[#0b0e17] shadow-[3px_3px_0_#000]'
                          : 'border-white/20 bg-[#111827] text-slate-200 shadow-[3px_3px_0_#000]'
                    }`}
                  >
                    {trait.label}
                  </button>
                </Magnet>
              );
            })}
          </div>

          <motion.div
            key={activeTrait.id}
            initial={reducedMotion ? false : { opacity: 0, y: 10, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            className="spider-panel bg-[#090d16] p-5 text-white"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-2xl uppercase italic tracking-wide text-[#facc15]">
                {activeTrait.headline}
              </h2>
              <span className="border border-[#38bdf8] bg-[#38bdf8]/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#38bdf8]">
                <DecryptedText
                  text={activeTrait.focusMetric}
                  speed={18}
                  triggerKey={activeTrait.id}
                />
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{activeTrait.detail}</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
