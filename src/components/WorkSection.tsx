import { ArrowUpRight, Cube } from '@phosphor-icons/react';
import { motion, useMotionValue, useReducedMotion, useTransform } from 'motion/react';
import { useState } from 'react';
import { portfolioData, type ProjectItem } from '../data/portfolioData';

const SURFACE_CLASSES: Record<ProjectItem['surface'], string> = {
  obsidian: 'bg-[#0b101a] text-white',
  cobalt: 'bg-[#315dff] text-white',
  crimson: 'bg-[#ed3d43] text-white',
};

interface ProjectCardProps {
  project: ProjectItem;
  reducedMotion: boolean;
  onSelect: (project: ProjectItem) => void;
}

function ProjectTiltCard({ project, reducedMotion, onSelect }: ProjectCardProps) {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useTransform(pointerX, [-0.5, 0.5], [-8, 8]);
  const rotateX = useTransform(pointerY, [-0.5, 0.5], [8, -8]);

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5);
    pointerY.set((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(project)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={reducedMotion ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
      whileHover={reducedMotion ? undefined : { y: -6 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      className={`group flex min-h-[280px] w-full flex-col justify-between p-7 text-left shadow-sm transition-shadow hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0b101a] ${SURFACE_CLASSES[project.surface]}`}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-white/85">
            {project.code}
          </span>
          <span className="inline-flex items-center gap-1.5 border border-white/25 px-2.5 py-1 font-mono text-[10px] font-semibold text-white">
            <Cube size={13} weight="bold" />
            <span>3D VIEW</span>
          </span>
        </div>

        <h3 className="text-3xl font-bold leading-[1.02] tracking-tight sm:text-[34px]">
          <span className="block">{project.titleLines[0]}</span>
          <span className="block">{project.titleLines[1]}</span>
        </h3>

        <p className="text-[15px] leading-relaxed text-white/90">{project.summary}</p>
      </div>

      <div className="mt-8 flex items-center justify-between border-t border-white/20 pt-4">
        <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-white/90">
          {project.tags.join(' · ')}
        </span>
        <ArrowUpRight
          size={18}
          weight="bold"
          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </div>
    </motion.button>
  );
}

interface WorkSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function WorkSection({ onSelectProject }: WorkSectionProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const [activeFilter, setActiveFilter] = useState<string>('ALL');

  const categories = ['ALL', 'BRAND WORLD', 'DIGITAL', 'CAMPAIGN'];
  const visibleProjects =
    activeFilter === 'ALL'
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === activeFilter);

  return (
    <section
      id="work"
      className="flex flex-1 items-center bg-[#f4f2ec] px-4 py-7 text-[#0b101a] sm:px-8 lg:px-16 lg:py-8"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl space-y-4"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#315dff]">
            {portfolioData.workSection.eyebrow}
          </p>
          <h1 className="text-4xl font-bold leading-[0.98] tracking-tight text-[#0b101a] sm:text-5xl lg:text-[56px]">
            <span className="block">{portfolioData.workSection.titleLines[0]}</span>
            <span className="block">{portfolioData.workSection.titleLines[1]}</span>
          </h1>
          <p className="max-w-[60ch] text-base leading-relaxed text-[#4b5563]">
            {portfolioData.workSection.subtitle}
          </p>
        </motion.div>

        {/* Interactive Category Filter */}
        <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
          {categories.map((cat) => {
            const active = activeFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 font-mono text-xs font-semibold tracking-[0.12em] transition-colors ${
                  active
                    ? 'bg-[#0b101a] text-white'
                    : 'border border-[#0b101a]/20 bg-white/60 text-[#0b101a] hover:border-[#0b101a]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="perspective-stage mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
          {visibleProjects.map((project) => (
            <ProjectTiltCard
              key={project.id}
              project={project}
              reducedMotion={reducedMotion}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
