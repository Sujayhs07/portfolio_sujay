import { ArrowUpRight, Globe, User, Users } from '@phosphor-icons/react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { portfolioData, type ProjectItem } from '../data/portfolioData';
import type { ThemeMode } from '../hooks/useTheme';
import { ComicBurstBadge } from './ComicBurstBadge';
import { Magnet } from './reactbits/Magnet';
import { SplitText } from './reactbits/SplitText';
import { SpotlightCard } from './reactbits/SpotlightCard';
import { TiltedCard } from './reactbits/TiltedCard';

const DARK_SURFACE_STYLES: Record<
  ProjectItem['surface'],
  { card: string; spotlight: string; accentTag: string; shadow: string }
> = {
  obsidian: {
    card: 'bg-[#111827] text-white',
    spotlight: 'rgba(250, 204, 21, 0.16)',
    accentTag: 'bg-[#facc15] text-[#090d16]',
    shadow: 'spider-panel-yellow',
  },
  cobalt: {
    card: 'bg-[#0f1f4a] text-white',
    spotlight: 'rgba(56, 189, 248, 0.22)',
    accentTag: 'bg-[#38bdf8] text-[#090d16]',
    shadow: 'spider-panel-cyan',
  },
  crimson: {
    card: 'bg-[#2a1019] text-white',
    spotlight: 'rgba(237, 61, 67, 0.24)',
    accentTag: 'bg-[#ed3d43] text-white',
    shadow: 'spider-panel-crimson',
  },
};

const LIGHT_SURFACE_STYLES: Record<
  ProjectItem['surface'],
  { card: string; spotlight: string; accentTag: string; shadow: string }
> = {
  obsidian: {
    card: 'bg-white text-[#090d16]',
    spotlight: 'rgba(6, 182, 212, 0.16)',
    accentTag: 'bg-[#090d16] text-white',
    shadow: 'spider-panel',
  },
  cobalt: {
    card: 'bg-[#090d16] text-white',
    spotlight: 'rgba(56, 189, 248, 0.22)',
    accentTag: 'bg-[#06b6d4] text-[#090d16]',
    shadow: 'spider-panel-cyan',
  },
  crimson: {
    card: 'bg-[#b91c22] text-white',
    spotlight: 'rgba(255, 255, 255, 0.22)',
    accentTag: 'bg-white text-[#090d16]',
    shadow: 'spider-panel',
  },
};

interface WorkSectionProps {
  theme: ThemeMode;
  onSelectProject: (project: ProjectItem) => void;
}

export function WorkSection({ theme, onSelectProject }: WorkSectionProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const [activeFilter, setActiveFilter] = useState<string>('ALL');
  const isLight = theme === 'light';
  const surfaceMap = isLight ? LIGHT_SURFACE_STYLES : DARK_SURFACE_STYLES;

  const categories = ['ALL', 'AI & VOICE', 'WEB3 & 3D', 'FULL-STACK'];
  const visibleProjects =
    activeFilter === 'ALL'
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === activeFilter);

  return (
    <section
      id="work"
      className="comic-noir-bg flex flex-1 items-center px-4 py-7 sm:px-8 sm:py-10 lg:px-14"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          className={`flex flex-col justify-between gap-5 border-b-4 pb-5 sm:gap-6 sm:pb-6 lg:flex-row lg:items-end ${
            isLight ? 'border-black' : 'border-white/15'
          }`}
        >
          <div className="max-w-3xl space-y-2.5 sm:space-y-3">
            <span
              className={`comic-skew-tag inline-block border-2 border-black px-3 py-1 font-mono text-[11px] font-black uppercase tracking-[0.14em] sm:text-xs ${
                isLight
                  ? 'bg-white text-[#ed3d43] shadow-[-3px_3px_0_#06b6d4,3px_3px_0_#ed3d43]'
                  : 'bg-[#facc15] text-[#090d16] shadow-[3px_3px_0_#ed3d43]'
              }`}
            >
              {portfolioData.workSection.eyebrow}
            </span>
            <h1 className="font-display text-4xl uppercase italic leading-[0.94] tracking-tight sm:text-5xl lg:text-6xl">
              <span className={`block comic-title-shadow ${isLight ? 'text-[#0b0e17]' : 'text-white'}`}>
                <SplitText text={portfolioData.workSection.titleLines[0]} stagger={0.025} />
              </span>
              <span
                className={`block comic-title-shadow-accent ${
                  isLight ? 'text-[#ed3d43]' : 'text-[#facc15]'
                }`}
              >
                <SplitText
                  text={portfolioData.workSection.titleLines[1]}
                  delay={0.14}
                  stagger={0.025}
                />
              </span>
            </h1>
            <p
              className={`max-w-[62ch] text-sm font-medium leading-relaxed sm:text-base ${
                isLight ? 'text-[#334155]' : 'text-slate-300'
              }`}
            >
              {portfolioData.workSection.subtitle}
            </p>
          </div>

          {/* Interactive Comic Filter Tabs */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {categories.map((cat) => {
              const active = activeFilter === cat;
              return (
                <Magnet key={cat} strength={0.16} padding={16}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(cat)}
                    className={`border-2 px-3.5 py-2 font-mono text-xs font-black tracking-[0.1em] transition-transform hover:-translate-y-0.5 ${
                      active
                        ? 'border-black bg-[#ed3d43] text-white shadow-[-2px_2px_0_#38bdf8,4px_4px_0_#facc15]'
                        : isLight
                          ? 'border-black bg-white text-[#0b0e17] shadow-[3px_3px_0_#000]'
                          : 'border-white/20 bg-[#111827] text-slate-200 shadow-[3px_3px_0_#000]'
                    }`}
                  >
                    {cat}
                  </button>
                </Magnet>
              );
            })}
          </div>
        </motion.div>

        {/* 6-Panel Comic Grid */}
        <motion.div
          layout
          className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleProjects.map((project, index) => {
            const style = surfaceMap[project.surface];
            return (
              <motion.div
                key={project.id}
                layout
                initial={reducedMotion ? false : { opacity: 0, y: 24, rotate: -1 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 22,
                  delay: reducedMotion ? 0 : index * 0.05,
                }}
              >
                <TiltedCard rotateAmplitude={8} scaleOnHover={1.025}>
                  <SpotlightCard
                    spotlightColor={style.spotlight}
                    className={`${style.shadow} group relative flex h-full min-h-[275px] flex-col justify-between p-6 ${style.card}`}
                  >
                    <div
                      aria-hidden="true"
                      className="comic-halftone-corner pointer-events-none absolute right-0 top-0 h-24 w-24 opacity-50"
                    />

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="relative z-10 flex h-full w-full flex-col justify-between text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#facc15]"
                    >
                      <div className="space-y-3.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`border-2 border-black px-2.5 py-0.5 font-mono text-[10px] font-black tracking-[0.12em] ${style.accentTag}`}
                          >
                            {project.code}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`inline-flex items-center gap-1 border px-2 py-0.5 font-mono text-[10px] font-extrabold ${
                                isLight && project.surface === 'obsidian'
                                  ? 'border-black bg-[#090d16] text-white'
                                  : 'border-white/25 bg-black/55 text-white'
                              }`}
                            >
                              {project.projectType === 'SELF PROJECT' ? (
                                <User size={11} weight="bold" />
                              ) : (
                                <Users size={11} weight="bold" />
                              )}
                              <span>{project.projectType}</span>
                            </span>
                            {project.liveUrl && (
                              <ComicBurstBadge
                                label="LIVE!"
                                bgColor="#10b981"
                                textColor="#090d16"
                                className="h-9 w-16"
                              />
                            )}
                          </div>
                        </div>

                        <h2
                          className={`font-display text-3xl uppercase italic leading-[0.96] tracking-tight sm:text-[34px] ${
                            isLight && project.surface === 'obsidian' ? 'text-[#090d16]' : 'text-white'
                          }`}
                        >
                          <span className="block">{project.titleLines[0]}</span>
                          <span className="block">{project.titleLines[1]}</span>
                        </h2>

                        <p
                          className={`text-sm leading-relaxed ${
                            isLight && project.surface === 'obsidian' ? 'text-slate-700' : 'text-white/90'
                          }`}
                        >
                          {project.summary}
                        </p>
                      </div>

                      <div
                        className={`mt-5 flex items-center justify-between gap-2 border-t-2 pt-3.5 ${
                          isLight && project.surface === 'obsidian' ? 'border-black/15' : 'border-white/20'
                        }`}
                      >
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className={`border px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider ${
                                isLight && project.surface === 'obsidian'
                                  ? 'border-black bg-slate-100 text-[#090d16]'
                                  : 'border-white/25 bg-black/35 text-slate-100'
                              }`}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <span
                          className={`inline-flex shrink-0 items-center gap-1 border-2 border-black px-2.5 py-1 font-mono text-[10px] font-black transition-transform group-hover:translate-x-0.5 ${
                            isLight
                              ? 'bg-[#06b6d4] text-[#090d16]'
                              : 'bg-[#facc15] text-[#090d16]'
                          }`}
                        >
                          {project.liveUrl ? <Globe size={12} weight="bold" /> : null}
                          <span>OPEN</span>
                          <ArrowUpRight size={13} weight="bold" />
                        </span>
                      </div>
                    </button>
                  </SpotlightCard>
                </TiltedCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
