import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

export type PageId = 'home' | 'work' | 'project' | 'about' | 'shelf' | 'contact';

const SECTOR_TITLES: Record<PageId, { code: string; label: string; accent: string }> = {
  home: { code: 'SECTOR 00', label: 'ARMOR BAY // SUJAY H S', accent: '#10b981' },
  work: { code: 'SECTOR 01', label: 'SELECTED WORK ARCHIVE', accent: '#315dff' },
  project: { code: 'SECTOR 01-B', label: 'PROJECT CASE FILE', accent: '#ed3d43' },
  about: { code: 'SECTOR 02', label: 'PLAYER TWO // ORIGIN', accent: '#ed3d43' },
  shelf: { code: 'SECTOR 03', label: 'INFINITE UNIVERSES', accent: '#315dff' },
  contact: { code: 'SECTOR 04', label: 'OPEN TRANSMISSION', accent: '#ed3d43' },
};

interface MarvelPageTransitionProps {
  transitionId: number;
  targetPage: PageId;
}

/**
 * Snappy Marvel comic-panel & Stark nanotech HUD wipe shown briefly on page switches.
 */
export function MarvelPageTransition({ transitionId, targetPage }: MarvelPageTransitionProps) {
  const reducedMotion = Boolean(useReducedMotion());
  if (reducedMotion || transitionId === 0) return null;

  const sector = SECTOR_TITLES[targetPage];

  return (
    <AnimatePresence>
      <motion.div
        key={transitionId}
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.2, delay: 0.42 }}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      >
        {/* Three staggered Marvel palette nanotech panels */}
        <motion.div
          initial={{ scaleX: 0, transformOrigin: 'left' }}
          animate={{ scaleX: [0, 1, 1, 0], transformOrigin: ['left', 'left', 'right', 'right'] }}
          transition={{ duration: 0.56, times: [0, 0.35, 0.58, 1], ease: [0.76, 0, 0.24, 1] }}
          className="absolute inset-0 bg-[#ed3d43]"
        />
        <motion.div
          initial={{ scaleX: 0, transformOrigin: 'left' }}
          animate={{ scaleX: [0, 1, 1, 0], transformOrigin: ['left', 'left', 'right', 'right'] }}
          transition={{
            duration: 0.56,
            delay: 0.04,
            times: [0, 0.35, 0.58, 1],
            ease: [0.76, 0, 0.24, 1],
          }}
          className="absolute inset-0 bg-[#0b101a]"
        />
        <motion.div
          initial={{ scaleX: 0, transformOrigin: 'left' }}
          animate={{ scaleX: [0, 1, 1, 0], transformOrigin: ['left', 'left', 'right', 'right'] }}
          transition={{
            duration: 0.56,
            delay: 0.07,
            times: [0, 0.35, 0.58, 1],
            ease: [0.76, 0, 0.24, 1],
          }}
          className="absolute inset-y-0 left-0 w-2 bg-[#315dff]"
        />

        {/* Centered Stark HUD Sector Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: [0, 1, 1, 0], scale: [0.92, 1, 1, 1.04] }}
          transition={{ duration: 0.54, times: [0, 0.25, 0.65, 1] }}
          className="relative flex h-full w-full items-center justify-center px-4"
        >
          <div className="border border-white/25 bg-[#080b12]/95 px-6 py-4 text-center shadow-2xl">
            <p
              className="font-mono text-[11px] font-bold tracking-[0.26em]"
              style={{ color: sector.accent }}
            >
              {sector.code}
            </p>
            <p className="mt-1 text-lg font-bold tracking-[0.08em] text-white sm:text-2xl">
              {sector.label}
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
