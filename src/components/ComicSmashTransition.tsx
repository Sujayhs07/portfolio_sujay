import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

export type PageId = 'home' | 'work' | 'project' | 'about' | 'shelf' | 'contact';

const SMASH_METADATA: Record<
  PageId,
  { issue: string; title: string; onomatopoeia: string; accent: string }
> = {
  home: {
    issue: 'HOME // ISSUE #01',
    title: 'SUJAY H S — HOME',
    onomatopoeia: 'BAM!',
    accent: '#facc15',
  },
  work: {
    issue: 'PROJECTS // 6 REPOS',
    title: 'MY PROJECTS',
    onomatopoeia: 'SMASH!',
    accent: '#ed3d43',
  },
  project: {
    issue: 'PROJECT // CASE FILE',
    title: 'PROJECT DETAILS',
    onomatopoeia: 'POW!',
    accent: '#38bdf8',
  },
  about: {
    issue: 'ABOUT // ORIGIN STORY',
    title: 'ABOUT SUJAY H S',
    onomatopoeia: 'WHAM!',
    accent: '#facc15',
  },
  shelf: {
    issue: 'OFF THE CLOCK // INTERESTS',
    title: 'INTEREST RECORD',
    onomatopoeia: 'ZAP!',
    accent: '#ed3d43',
  },
  contact: {
    issue: 'CONTACT // SIGNAL',
    title: 'GET IN TOUCH',
    onomatopoeia: 'PING!',
    accent: '#38bdf8',
  },
};

interface ComicSmashTransitionProps {
  transitionId: number;
  targetPage: PageId;
}

/**
 * Compact, clearly readable comic-book page smash transition:
 * four comic panels close smoothly, hold steady for ~560ms with a crisp
 * starburst + page title so visitors can easily read it, then open smoothly.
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
        transition={{ duration: 0.16, delay: 0.96 }}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      >
        {/* Top-Left Crimson Comic Shard */}
        <motion.div
          initial={{ x: '-105%', y: '-30%', rotate: -5 }}
          animate={{
            x: ['-105%', '0%', '0%', '-110%'],
            y: ['-30%', '0%', '0%', '-38%'],
            rotate: [-5, 0, 0, -6],
          }}
          transition={{ duration: 1.08, times: [0, 0.24, 0.74, 1], ease: [0.22, 1, 0.36, 1] }}
          className="comic-crimson-bg absolute -left-8 -top-8 h-[60%] w-[62%] border-4 border-[#090d16] shadow-2xl"
        />

        {/* Top-Right Yellow Comic Shard */}
        <motion.div
          initial={{ x: '105%', y: '-30%', rotate: 5 }}
          animate={{
            x: ['105%', '0%', '0%', '110%'],
            y: ['-30%', '0%', '0%', '-38%'],
            rotate: [5, 0, 0, 6],
          }}
          transition={{
            duration: 1.08,
            delay: 0.02,
            times: [0, 0.24, 0.74, 1],
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute -right-8 -top-8 h-[60%] w-[62%] border-4 border-[#090d16] bg-[#facc15] shadow-2xl"
        />

        {/* Bottom-Left Cobalt Comic Shard */}
        <motion.div
          initial={{ x: '-105%', y: '30%', rotate: 4 }}
          animate={{
            x: ['-105%', '0%', '0%', '-110%'],
            y: ['30%', '0%', '0%', '38%'],
            rotate: [4, 0, 0, 6],
          }}
          transition={{
            duration: 1.08,
            delay: 0.03,
            times: [0, 0.24, 0.74, 1],
            ease: [0.22, 1, 0.36, 1],
          }}
          className="comic-cobalt-bg absolute -bottom-8 -left-8 h-[60%] w-[62%] border-4 border-[#090d16] shadow-2xl"
        />

        {/* Bottom-Right Ink-Black Halftone Shard */}
        <motion.div
          initial={{ x: '105%', y: '30%', rotate: -4 }}
          animate={{
            x: ['105%', '0%', '0%', '110%'],
            y: ['30%', '0%', '0%', '38%'],
            rotate: [-4, 0, 0, -6],
          }}
          transition={{
            duration: 1.08,
            delay: 0.01,
            times: [0, 0.24, 0.74, 1],
            ease: [0.22, 1, 0.36, 1],
          }}
          className="comic-noir-bg absolute -bottom-8 -right-8 h-[60%] w-[62%] border-4 border-[#090d16] shadow-2xl"
        />

        {/* Subtle Speed Lines on Impact */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.5, 0.35, 0] }}
          transition={{ duration: 0.9, delay: 0.14, times: [0, 0.22, 0.72, 1] }}
          className="comic-speed-rays absolute inset-0"
        />

        {/* Compact, Steady & Readable Center Smash Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.75 }}
          animate={{
            opacity: [0, 1, 1, 0],
            scale: [0.75, 1.03, 1, 0.95],
          }}
          transition={{ duration: 0.96, delay: 0.1, times: [0, 0.2, 0.78, 1] }}
          className="relative flex h-full w-full items-center justify-center px-4"
        >
          <div className="flex flex-col items-center gap-2">
            {/* Compact Starburst */}
            <div className="relative flex items-center justify-center">
              <svg
                viewBox="0 0 260 150"
                className="w-[175px] sm:w-[205px] drop-shadow-[5px_5px_0_#090d16]"
                aria-hidden="true"
              >
                <polygon
                  points="130,4 154,36 196,12 192,50 246,44 214,78 256,104 206,112 224,144 172,126 146,148 126,120 88,146 84,114 26,132 52,96 6,78 52,58 24,24 78,42 94,8"
                  fill={meta.accent}
                  stroke="#090d16"
                  strokeWidth="5"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="absolute font-display text-3xl italic tracking-wider text-[#090d16] sm:text-4xl">
                {meta.onomatopoeia}
              </span>
            </div>

            {/* Clean Non-Overlapping Title Plate */}
            <div className="border-3 border-[#090d16] bg-white px-5 py-2 text-center shadow-[-3px_3px_0_#38bdf8,4px_4px_0_#ed3d43]">
              <p className="font-mono text-[10px] font-black tracking-[0.18em] text-[#ed3d43]">
                {meta.issue}
              </p>
              <p className="mt-0.5 font-display text-lg uppercase tracking-wide text-[#090d16] sm:text-xl">
                {meta.title}
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
