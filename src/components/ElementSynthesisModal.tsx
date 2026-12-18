import {
  ArrowCounterClockwise,
  ArrowDownRight,
  ArrowUpRight,
  Crosshair,
  X,
} from '@phosphor-icons/react';
import { useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { portfolioData, type ProjectItem } from '../data/portfolioData';
import { SynthesisSceneCanvas } from './three/SynthesisSceneCanvas';

interface ElementSynthesisModalProps {
  onClose: () => void;
  onEnterAllWork: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

const PHASE_COPY: Record<1 | 2 | 3, { status: string; title: string }> = {
  1: {
    status: 'PHASE 01 // STARK LAB ISOLATION',
    title: 'HOLDING HOLOGRAPHIC CORE',
  },
  2: {
    status: 'PHASE 02 // RADIAL DISPERSION',
    title: 'RELEASING PROJECT NODES',
  },
  3: {
    status: 'PHASE 03 // 3D HOLO-CHAMBER ACTIVE',
    title: 'CLICK ANY PROJECT POINT TO OPEN',
  },
};

export function ElementSynthesisModal({
  onClose,
  onEnterAllWork,
  onSelectProject,
}: ElementSynthesisModalProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const [phase, setPhase] = useState<1 | 2 | 3>(1);
  const [replayKey, setReplayKey] = useState(0);
  const [resetViewKey, setResetViewKey] = useState(0);
  const labelRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleReplay = () => {
    setPhase(1);
    setReplayKey((k) => k + 1);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const currentCopy = PHASE_COPY[phase];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="360-degree interactive 3D Explore Projects hologram"
      className="fixed inset-0 z-50 flex flex-col justify-between overflow-hidden bg-[#03070f] text-white"
    >
      {/* Subtle Stark-Lab Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_78%_68%_at_50%_52%,rgba(14,116,144,0.34)_0%,rgba(6,24,42,0.65)_48%,#03070f_100%)]"
      />

      {/* Top HUD Telemetry Bar */}
      <div className="relative z-30 flex items-center justify-between border-b border-cyan-400/15 bg-[#03070f]/80 px-4 py-3.5 backdrop-blur-md sm:px-8">
        <div>
          <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-cyan-300">
            {currentCopy.status}
          </p>
          <p className="mt-0.5 text-sm font-bold tracking-tight text-white sm:text-base">
            {currentCopy.title}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setResetViewKey((k) => k + 1)}
            className="inline-flex items-center gap-1.5 border border-white/20 bg-white/5 px-3 py-2 font-mono text-xs font-semibold text-white transition-colors hover:border-cyan-300/60 hover:bg-cyan-400/10"
          >
            <Crosshair size={14} weight="bold" />
            <span className="hidden sm:inline">RESET VIEW</span>
          </button>

          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-1.5 border border-white/20 bg-white/5 px-3 py-2 font-mono text-xs font-semibold text-white transition-colors hover:border-cyan-300/60 hover:bg-cyan-400/10"
          >
            <ArrowCounterClockwise size={14} weight="bold" />
            <span className="hidden sm:inline">REPLAY</span>
          </button>

          <button
            type="button"
            onClick={onEnterAllWork}
            className="inline-flex items-center gap-1.5 bg-[#315dff] px-4 py-2 font-mono text-xs font-bold tracking-[0.08em] text-white transition-colors hover:bg-[#244ee8]"
          >
            <span>ALL WORK</span>
            <ArrowDownRight size={14} weight="bold" />
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close 3D hologram stage"
            className="flex size-9 items-center justify-center border border-white/20 text-white hover:border-white"
          >
            <X size={16} weight="bold" />
          </button>
        </div>
      </div>

      {/* Full 360° 3D Three.js Stage + Live-Tracked Clickable Project Point Labels */}
      <div className="relative flex-1 overflow-hidden">
        <SynthesisSceneCanvas
          replayKey={replayKey}
          resetViewKey={resetViewKey}
          reducedMotion={reducedMotion}
          labelRefs={labelRefs}
          onPhaseChange={setPhase}
          onSelectProject={onSelectProject}
        />

        {/* Floating 3D-Projected Project Points (click any point to open its details page) */}
        <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
          {portfolioData.projects.map((project, idx) => (
            <button
              key={project.id}
              ref={(el) => {
                labelRefs.current[idx] = el;
              }}
              type="button"
              onClick={() => onSelectProject(project)}
              style={{ opacity: 0 }}
              className="group absolute left-0 top-0 inline-flex items-center gap-2 border border-cyan-300/60 bg-[#040a16]/90 px-3 py-1.5 text-left shadow-[0_0_20px_rgba(56,189,248,0.35)] backdrop-blur-md transition-colors hover:border-white hover:bg-[#315dff]"
            >
              <span
                className="size-2 rounded-full"
                style={{ backgroundColor: project.accentHex }}
                aria-hidden="true"
              />
              <span className="whitespace-nowrap font-mono text-[11px] font-bold tracking-[0.08em] text-white">
                {project.titleLines.join(' ')}
              </span>
              <ArrowUpRight
                size={13}
                weight="bold"
                className="text-cyan-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Interactive Project Point Strip */}
      <div className="relative z-30 border-t border-cyan-400/15 bg-[#03070f]/85 px-4 py-3.5 backdrop-blur-md sm:px-8">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {portfolioData.projects.map((project, idx) => {
              const unlocked = phase >= idx + 1;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className={`inline-flex items-center gap-1.5 border px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] transition-all duration-300 hover:border-white hover:bg-[#315dff] hover:text-white ${
                    unlocked
                      ? 'border-cyan-400/60 bg-cyan-400/15 text-cyan-200'
                      : 'border-white/10 bg-white/5 text-white/40'
                  }`}
                >
                  <span>{project.titleLines.join(' ')}</span>
                  <ArrowUpRight size={12} weight="bold" />
                </button>
              );
            })}
          </div>

          <p className="font-mono text-[11px] text-cyan-200/80">
            360° Orbit: Drag anywhere · Scroll to zoom · Click any project point
          </p>
        </div>
      </div>
    </div>
  );
}
