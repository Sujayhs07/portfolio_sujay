import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle,
  GithubLogo,
  Globe,
  User,
  Users,
} from '@phosphor-icons/react';
import { motion, useReducedMotion } from 'motion/react';
import { portfolioData, type ProjectItem } from '../data/portfolioData';
import type { ThemeMode } from '../hooks/useTheme';
import { ComicBurstBadge } from './ComicBurstBadge';
import { DecryptedText } from './reactbits/DecryptedText';
import { Magnet } from './reactbits/Magnet';
import { SplitText } from './reactbits/SplitText';
import { TiltedCard } from './reactbits/TiltedCard';

interface ProjectDetailSectionProps {
  theme: ThemeMode;
  project: ProjectItem;
  onBackToWork: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

const POSTER_COLORS: Record<ProjectItem['surface'], string> = {
  obsidian: 'bg-[#0b0e17] text-white',
  cobalt: 'bg-[#1d4ed8] text-white',
  crimson: 'bg-[#ed3d43] text-white',
};

export function ProjectDetailSection({
  theme,
  project,
  onBackToWork,
  onSelectProject,
}: ProjectDetailSectionProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const isLight = theme === 'light';
  const currentIndex = portfolioData.projects.findIndex((p) => p.id === project.id);
  const nextProject =
    portfolioData.projects[(currentIndex + 1) % portfolioData.projects.length];

  return (
    <section className="comic-noir-bg flex flex-1 items-center px-4 py-10 sm:px-8 lg:px-14">
      <div className="mx-auto w-full max-w-[1400px]">
        {/* Top Action Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Magnet strength={0.2}>
            <button
              type="button"
              onClick={onBackToWork}
              className="inline-flex items-center gap-2 border-3 border-black bg-white px-4 py-2 font-mono text-xs font-black uppercase tracking-[0.1em] text-[#0b0e17] shadow-[-2px_2px_0_#06b6d4,4px_4px_0_#ed3d43] transition-transform hover:-translate-y-0.5"
            >
              <ArrowLeft size={14} weight="bold" />
              <span>ALL 6 PROJECTS</span>
            </button>
          </Magnet>

          <span
            className={`border-2 px-3 py-1 font-mono text-xs font-bold tracking-[0.16em] ${
              isLight
                ? 'border-black bg-white text-[#090d16] shadow-[-2px_2px_0_#06b6d4,3px_3px_0_#ed3d43]'
                : 'border-[#facc15] bg-[#0b0e17] text-[#facc15]'
            }`}
          >
            CASE FILE #{String(currentIndex + 1).padStart(2, '0')} // {project.year}
          </span>
        </div>

        {/* Full-Spread Comic Case File */}
        <motion.div
          key={project.id}
          initial={reducedMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 250, damping: 23 }}
          className="grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          {/* Left Comic Cover Dossier */}
          <div className="lg:col-span-5">
            <TiltedCard rotateAmplitude={7} scaleOnHover={1.015}>
              <div
                className={`comic-panel-yellow relative flex h-full flex-col justify-between overflow-hidden p-7 ${POSTER_COLORS[project.surface]}`}
              >
                <div aria-hidden="true" className="comic-speed-rays pointer-events-none absolute inset-0" />

                <div className="relative z-10 space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="border-2 border-black bg-[#facc15] px-3 py-1 font-mono text-xs font-black text-[#0b0e17]">
                      {project.code}
                    </span>
                    <ComicBurstBadge
                      label={project.liveUrl ? 'LIVE!' : 'REPO!'}
                      bgColor={project.liveUrl ? '#10b981' : '#facc15'}
                      className="h-12 w-20"
                    />
                  </div>

                  <div>
                    <p className="inline-flex items-center gap-1.5 border border-white/30 bg-black/30 px-2.5 py-1 font-mono text-[11px] font-bold">
                      {project.projectType === 'SELF PROJECT' ? (
                        <User size={12} weight="bold" />
                      ) : (
                        <Users size={12} weight="bold" />
                      )}
                      <span>{project.projectType}</span>
                    </p>
                    <h1 className="mt-3 font-display text-4xl uppercase italic leading-[0.94] sm:text-5xl">
                      <SplitText text={project.titleLines.join(' ')} stagger={0.025} />
                    </h1>
                  </div>

                  <div className="border-t-2 border-white/25 pt-4">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#facc15]">
                      ROLE // <DecryptedText text={project.role} speed={20} triggerKey={project.id} />
                    </p>
                    <ul className="mt-3 space-y-2">
                      {project.deliverables.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-sm font-semibold">
                          <CheckCircle size={16} weight="fill" className="shrink-0 text-[#facc15]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Direct Repo & Live Deploy Links */}
                <div className="relative z-10 mt-7 flex flex-wrap gap-3 border-t-2 border-white/25 pt-5">
                  {project.liveUrl && (
                    <Magnet strength={0.22}>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 border-3 border-black bg-[#10b981] px-4 py-2.5 font-mono text-xs font-black uppercase text-[#0b0e17] shadow-[4px_4px_0_#000] transition-transform hover:-translate-y-0.5"
                      >
                        <Globe size={15} weight="bold" />
                        <span>VISIT LIVE SITE</span>
                        <ArrowUpRight size={14} weight="bold" />
                      </a>
                    </Magnet>
                  )}
                  <Magnet strength={0.22}>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 border-3 border-black bg-white px-4 py-2.5 font-mono text-xs font-black uppercase text-[#0b0e17] shadow-[4px_4px_0_#000] transition-transform hover:-translate-y-0.5"
                    >
                      <GithubLogo size={15} weight="bold" />
                      <span>GITHUB REPO</span>
                      <ArrowUpRight size={14} weight="bold" />
                    </a>
                  </Magnet>
                </div>
              </div>
            </TiltedCard>
          </div>

          {/* Right Story Panels */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-7">
            <div
              className={`spider-panel-cyan p-6 ${
                isLight ? 'bg-white text-[#0b0e17]' : 'bg-[#111827] text-white'
              }`}
            >
              <p
                className={`font-mono text-xs font-black uppercase tracking-[0.14em] ${
                  isLight ? 'text-[#2563eb]' : 'text-[#38bdf8]'
                }`}
              >
                MISSION BRIEF
              </p>
              <p className="mt-2 text-lg font-bold leading-snug sm:text-xl">{project.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border-2 border-black bg-[#facc15] px-2.5 py-1 font-mono text-[11px] font-black text-[#090d16]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div
                className={`spider-panel-crimson p-6 ${
                  isLight ? 'bg-white text-[#0b0e17]' : 'bg-[#111827] text-white'
                }`}
              >
                <span className="inline-block border-2 border-black bg-[#ed3d43] px-2.5 py-0.5 font-mono text-[10px] font-black uppercase text-white">
                  THE CHALLENGE
                </span>
                <p
                  className={`mt-3 text-sm font-medium leading-relaxed ${
                    isLight ? 'text-[#334155]' : 'text-slate-300'
                  }`}
                >
                  {project.challenge}
                </p>
              </div>

              <div
                className={`spider-panel-yellow p-6 ${
                  isLight ? 'bg-white text-[#090d16]' : 'bg-[#161f33] text-white'
                }`}
              >
                <span
                  className={`inline-block border-2 border-black px-2.5 py-0.5 font-mono text-[10px] font-black uppercase ${
                    isLight ? 'bg-[#06b6d4] text-[#090d16]' : 'bg-[#facc15] text-[#090d16]'
                  }`}
                >
                  THE OUTCOME
                </span>
                <p className="mt-3 text-sm font-semibold leading-relaxed">{project.outcome}</p>
              </div>
            </div>

            {/* Next Issue Smash Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-3 border-black bg-[#2563eb] p-5 text-white shadow-[6px_6px_0_#000]">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#facc15]">
                  CONTINUE READING
                </p>
                <p className="font-display text-2xl uppercase italic tracking-wide">
                  NEXT ISSUE: {nextProject.titleLines.join(' ')}
                </p>
              </div>
              <Magnet strength={0.22}>
                <button
                  type="button"
                  onClick={() => onSelectProject(nextProject)}
                  className="inline-flex items-center gap-2 border-3 border-black bg-[#facc15] px-5 py-3 font-mono text-xs font-black uppercase text-[#0b0e17] shadow-[4px_4px_0_#000] transition-transform hover:-translate-y-0.5"
                >
                  <span>SMASH TO NEXT</span>
                  <ArrowRight size={15} weight="bold" />
                </button>
              </Magnet>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
