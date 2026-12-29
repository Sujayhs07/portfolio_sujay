import { ArrowUpRight, Globe, User, Users } from '@phosphor-icons/react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { portfolioData, type ProjectItem } from '../data/portfolioData';
import { ComicBurstBadge } from './ComicBurstBadge';
import { Magnet } from './reactbits/Magnet';
import { SplitText } from './reactbits/SplitText';
import { SpotlightCard } from './reactbits/SpotlightCard';
import { TiltedCard } from './reactbits/TiltedCard';

const SURFACE_STYLES: Record<
  ProjectItem['surface'],
  { card: string; spotlight: string; accentTag: string }
> = {
  obsidian: {
    card: 'bg-[#0b0e17] text-white',
    spotlight: 'rgba(250, 204, 21, 0.2)',
    accentTag: 'bg-[#facc15] text-[#0b0e17]',
  },
  cobalt: {
    card: 'bg-[#1d4ed8] text-white',
    spotlight: 'rgba(56, 189, 248, 0.24)',
    accentTag: 'bg-white text-[#0b0e17]',
  },
  crimson: {
    card: 'bg-[#ed3d43] text-white',
    spotlight: 'rgba(255, 255, 255, 0.2)',
    accentTag: 'bg-[#facc15] text-[#0b0e17]',
  },
};

interface WorkSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function WorkSection({ onSelectProject }: WorkSectionProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const [activeFilter, setActiveFilter] = useState<string>('ALL');

  const categories = ['ALL', 'AI & VOICE', 'WEB3 & 3D', 'FULL-STACK'];
  const visibleProjects =
    activeFilter === 'ALL'
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === activeFilter);

  return (
    <section
      id="work"
      className="comic-paper-bg flex flex-1 items-center px-4 py-10 text-[#0b0e17] sm:px-8 lg:px-14"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        {/* Comic Issue Masthead */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          className="flex flex-col justify-between gap-6 border-b-4 border-[#0b0e17] pb-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-3xl space-y-3">
            <span className="comic-skew-tag inline-block border-2 border-[#0b0e17] bg-[#facc15] px-3 py-1 font-mono text-xs font-black uppercase tracking-[0.14em] text-[#0b0e17] shadow-[3px_3px_0_#0b0e17]">
              {portfolioData.workSection.eyebrow}
            </span>
            <h1 className="font-display text-5xl uppercase italic leading-[0.94] tracking-tight text-[#0b0e17] sm:text-6xl">
              <SplitText text={portfolioData.workSection.titleLines[0]} stagger={0.025} />
              <span className="block text-[#ed3d43]">
                <SplitText
                  text={portfolioData.workSection.titleLines[1]}
                  delay={0.14}
                  stagger={0.025}
                />
              </span>
            </h1>
            <p className="max-w-[62ch] text-sm font-medium leading-relaxed text-[#1e293b] sm:text-base">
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
                    className={`border-3 border-[#0b0e17] px-3.5 py-2 font-mono text-xs font-black tracking-[0.1em] transition-transform hover:-translate-y-0.5 ${
                      active
                        ? 'bg-[#ed3d43] text-white shadow-[4px_4px_0_#0b0e17]'
                        : 'bg-white text-[#0b0e17] shadow-[3px_3px_0_#0b0e17]'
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
            const style = SURFACE_STYLES[project.surface];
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
                    className={`comic-panel group relative flex h-full min-h-[275px] flex-col justify-between p-6 ${style.card}`}
                  >
                    {/* Halftone Accent Corner */}
                    <div
                      aria-hidden="true"
                      className="comic-halftone-corner pointer-events-none absolute right-0 top-0 h-24 w-24 opacity-40"
                    />

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="relative z-10 flex h-full w-full flex-col justify-between text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#facc15]"
                    >
                      <div className="space-y-3.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`border-2 border-[#0b0e17] px-2.5 py-0.5 font-mono text-[10px] font-black tracking-[0.12em] ${style.accentTag}`}
                          >
                            {project.code}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <span className="inline-flex items-center gap-1 border-2 border-[#0b0e17] bg-white px-2 py-0.5 font-mono text-[10px] font-extrabold text-[#0b0e17]">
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
                                textColor="#0b0e17"
                                className="h-9 w-16"
                              />
                            )}
                          </div>
                        </div>

                        <h2 className="font-display text-3xl uppercase italic leading-[0.96] tracking-tight sm:text-[34px]">
                          <span className="block">{project.titleLines[0]}</span>
                          <span className="block">{project.titleLines[1]}</span>
                        </h2>

                        <p className="text-sm leading-relaxed text-white/90">{project.summary}</p>
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-2 border-t-2 border-white/25 pt-3.5">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="border border-white/35 bg-black/25 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <span className="inline-flex shrink-0 items-center gap-1 border-2 border-[#0b0e17] bg-[#facc15] px-2.5 py-1 font-mono text-[10px] font-black text-[#0b0e17] transition-transform group-hover:translate-x-0.5">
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
