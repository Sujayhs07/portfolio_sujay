import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

export type PageId = 'home' | 'work' | 'project' | 'about' | 'shelf' | 'contact';

const SMASH_METADATA: Record<
  PageId,
  { issue: string; title: string; onomatopoeia: string; accent: string }
> = {
  home: {
    issue: 'COVER // ISSUE #01',
    title: 'SUJAY H S — HOME',
    onomatopoeia: 'BAM!',
    accent: '#facc15',
  },
  work: {
    issue: 'ARCHIVE // 6 SYSTEMS',
    title: 'SHIPPED PROJECTS',
    onomatopoeia: 'SMASH!',
    accent: '#ed3d43',
  },
  project: {
    issue: 'CASE FILE // DEEP DIVE',
    title: 'PROJECT BREAKDOWN',
    onomatopoeia: 'POW!',
    accent: '#38bdf8',
  },
  about: {
    issue: 'ORIGIN STORY // DEV',
    title: 'ABOUT SUJAY H S',
    onomatopoeia: 'WHAM!',
    accent: '#facc15',
  },
  shelf: {
    issue: 'OFF THE CLOCK // SPREAD',
    title: 'MARVEL & PS5 SHELF',
    onomatopoeia: 'ZAP!',
    accent: '#ed3d43',
  },
  contact: {
    issue: 'NEXT ISSUE // SIGNAL',
    title: 'OPEN TRANSMISSION',
    onomatopoeia: 'PING!',
    accent: '#2563eb',
  },
};

interface ComicSmashTransitionProps {
  transitionId: number;
  targetPage: PageId;
}

/**
 * Full-screen comic-book page smash transition: four comic panel shards slam inward,
 * flash a jagged starburst impact badge, and shatter outward to reveal the page.
 */
export function ComicSmashTransition({ transitionId, targetPage }: ComicSmashTransitionProps) {
  const reducedMotion = Boolean(useReducedMotion());
  if (reducedMotion || transitionId === 0) return null;

  const meta = SMASH_METADATA[targetPage];

  return (
    <AnimatePresence>
      <motion.div
        key={transitionId}
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.16, delay: 0.48 }}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      >
        {/* Top-Left Crimson Comic Shard */}
        <motion.div
          initial={{ x: '-105%', y: '-35%', rotate: -8 }}
          animate={{
            x: ['-105%', '0%', '0%', '-110%'],
            y: ['-35%', '0%', '0%', '-45%'],
            rotate: [-8, 0, 0, -10],
          }}
          transition={{ duration: 0.62, times: [0, 0.34, 0.62, 1], ease: [0.22, 1, 0.36, 1] }}
          className="comic-crimson-bg absolute -left-8 -top-8 h-[60%] w-[62%] border-4 border-[#0b0e17] shadow-2xl"
        />

        {/* Top-Right Yellow Comic Shard */}
        <motion.div
          initial={{ x: '105%', y: '-35%', rotate: 8 }}
          animate={{
            x: ['105%', '0%', '0%', '110%'],
            y: ['-35%', '0%', '0%', '-45%'],
            rotate: [8, 0, 0, 10],
          }}
          transition={{
            duration: 0.62,
            delay: 0.02,
            times: [0, 0.34, 0.62, 1],
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute -right-8 -top-8 h-[60%] w-[62%] border-4 border-[#0b0e17] bg-[#facc15] shadow-2xl"
        />

        {/* Bottom-Left Cobalt Comic Shard */}
        <motion.div
          initial={{ x: '-105%', y: '35%', rotate: 6 }}
          animate={{
            x: ['-105%', '0%', '0%', '-110%'],
            y: ['35%', '0%', '0%', '45%'],
            rotate: [6, 0, 0, 9],
          }}
          transition={{
            duration: 0.62,
            delay: 0.03,
            times: [0, 0.34, 0.62, 1],
            ease: [0.22, 1, 0.36, 1],
          }}
          className="comic-cobalt-bg absolute -bottom-8 -left-8 h-[60%] w-[62%] border-4 border-[#0b0e17] shadow-2xl"
        />

        {/* Bottom-Right Ink-Black Halftone Shard */}
        <motion.div
          initial={{ x: '105%', y: '35%', rotate: -6 }}
          animate={{
            x: ['105%', '0%', '0%', '110%'],
            y: ['35%', '0%', '0%', '45%'],
            rotate: [-6, 0, 0, -9],
          }}
          transition={{
            duration: 0.62,
            delay: 0.01,
            times: [0, 0.34, 0.62, 1],
            ease: [0.22, 1, 0.36, 1],
          }}
          className="comic-noir-bg absolute -bottom-8 -right-8 h-[60%] w-[62%] border-4 border-[#0b0e17] shadow-2xl"
        />

        {/* Impact White Flash + Speed Lines at Collision */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: [0, 0.9, 0], scale: [0.6, 1.3, 1.6] }}
          transition={{ duration: 0.38, delay: 0.16, times: [0, 0.35, 1] }}
          className="comic-speed-rays absolute inset-0 bg-white/30"
        />

        {/* Center Comic Action Starburst + Issue Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.35, rotate: -14 }}
          animate={{
            opacity: [0, 1, 1, 0],
            scale: [0.35, 1.12, 1, 1.35],
            rotate: [-14, 3, -2, 6],
          }}
          transition={{ duration: 0.56, delay: 0.1, times: [0, 0.32, 0.72, 1] }}
          className="relative flex h-full w-full items-center justify-center px-4"
        >
          <div className="relative flex flex-col items-center">
            {/* Jagged SVG Comic Starburst Behind Label */}
            <svg
              viewBox="0 0 260 150"
              className="w-[260px] sm:w-[340px] drop-shadow-[6px_6px_0_#0b0e17]"
              aria-hidden="true"
            >
              <polygon
                points="130,4 154,36 196,12 192,50 246,44 214,78 256,104 206,112 224,144 172,126 146,148 126,120 88,146 84,114 26,132 52,96 6,78 52,58 24,24 78,42 94,8"
                fill={meta.accent}
                stroke="#0b0e17"
                strokeWidth="5"
                strokeLinejoin="round"
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-display text-4xl italic tracking-wider text-[#0b0e17] sm:text-5xl">
                {meta.onomatopoeia}
              </span>
            </div>

            <div className="-mt-3 border-3 border-[#0b0e17] bg-[#faf6ea] px-4 py-1.5 text-center shadow-[4px_4px_0_#0b0e17]">
              <p className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#ed3d43]">
                {meta.issue}
              </p>
              <p className="font-display text-base tracking-wide text-[#0b0e17] sm:text-lg">
                {meta.title}
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
