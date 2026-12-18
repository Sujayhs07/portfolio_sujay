import { ArrowLeft, ArrowRight, Cube } from '@phosphor-icons/react';
import { motion, useReducedMotion } from 'motion/react';
import { portfolioData, type ProjectItem } from '../data/portfolioData';
import { ProjectArtifactCanvas } from './three/ProjectArtifactCanvas';

interface ProjectDetailSectionProps {
  project: ProjectItem;
  onBackToWork: () => void;
  onOpenExplore: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectDetailSection({
  project,
  onBackToWork,
  onOpenExplore,
  onSelectProject,
}: ProjectDetailSectionProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const currentIndex = portfolioData.projects.findIndex((p) => p.id === project.id);
  const nextProject =
    portfolioData.projects[(currentIndex + 1) % portfolioData.projects.length];

  return (
    <section className="flex flex-1 items-center bg-[#080b12] px-4 py-10 text-white sm:px-8 lg:px-16">
      <div className="mx-auto w-full max-w-[1400px]">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToWork}
            className="inline-flex items-center gap-2 border border-white/20 bg-white/5 px-4 py-2 font-mono text-xs font-bold tracking-[0.1em] text-white transition-colors hover:border-white/50 hover:bg-white/10"
          >
            <ArrowLeft size={14} weight="bold" />
            <span>ALL PROJECTS</span>
          </button>

          <button
            type="button"
            onClick={onOpenExplore}
            className="inline-flex items-center gap-2 border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 font-mono text-xs font-bold tracking-[0.1em] text-cyan-200 transition-colors hover:border-cyan-300 hover:bg-cyan-400/20"
          >
            <Cube size={14} weight="bold" />
            <span>RETURN TO 3D EXPLORE</span>
          </button>
        </div>

        <motion.div
          key={project.id}
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 overflow-hidden border border-white/15 bg-[#0b101a] lg:grid-cols-12"
        >
          {/* Left: Interactive 3D Project Artifact Stage */}
          <div className="relative min-h-[340px] bg-[#060911] lg:col-span-5 lg:min-h-[460px]">
            <ProjectArtifactCanvas
              mode={project.artifactMode}
              accentHex={project.accentHex}
              reducedMotion={reducedMotion}
            />
            <span className="pointer-events-none absolute bottom-3 left-3 border border-white/15 bg-[#0b101a]/85 px-2.5 py-1 font-mono text-[10px] text-[#cbd5e1]">
              DRAG TO INSPECT 3D ARTIFACT
            </span>
          </div>

          {/* Right: Case Study Breakdown */}
          <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
            <div className="space-y-6">
              <div className="space-y-2">
                <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#315dff]">
                  {project.code} · {project.year}
                </p>
                <h1 className="text-4xl font-bold leading-[0.98] tracking-tight text-white sm:text-5xl">
                  {project.titleLines.join(' ')}
                </h1>
                <p className="max-w-[60ch] pt-1 text-base leading-relaxed text-[#cbd5e1]">
                  {project.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 border-t border-white/10 pt-5 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#9aa5b7]">
                    CHALLENGE
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#e5e9f2]">
                    {project.challenge}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#9aa5b7]">
                    OUTCOME
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white">{project.outcome}</p>
                </div>
              </div>

              <div className="space-y-3 border-t border-white/10 pt-5">
                <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#9aa5b7]">
                  ROLE: <span className="text-white">{project.role}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.deliverables.map((item) => (
                    <span
                      key={item}
                      className="border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-white"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#9aa5b7]">
                {project.tags.join(' · ')}
              </span>

              <button
                type="button"
                onClick={() => onSelectProject(nextProject)}
                className="inline-flex items-center gap-2 bg-[#ed3d43] px-5 py-2.5 font-mono text-xs font-bold tracking-[0.1em] text-white transition-colors hover:bg-[#dc2f35]"
              >
                <span>NEXT // {nextProject.titleLines.join(' ')}</span>
                <ArrowRight size={14} weight="bold" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
