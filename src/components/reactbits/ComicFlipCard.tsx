import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { useState, type ReactNode } from 'react';

interface ComicFlipCardProps {
  front: ReactNode;
  back: ReactNode;
  flipped: boolean;
  onToggleFlip: () => void;
  ariaLabel: string;
}

/**
 * Clean 3D Marvel-style collector card combining React Bits TiltedCard + GlareHover:
 * - Subtle idle levitation
 * - Smooth spring-damped 3D tilt toward the cursor
 * - Glossy diagonal specular glare sweep (no muddy rainbow overlay)
 * - Snappy 180deg 3D spring flip with slight lift on click
 */
export function ComicFlipCard({
  front,
  back,
  flipped,
  onToggleFlip,
  ariaLabel,
}: ComicFlipCardProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const [hovered, setHovered] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const smoothX = useSpring(rawX, { stiffness: 260, damping: 24, mass: 0.5 });
  const smoothY = useSpring(rawY, { stiffness: 260, damping: 24, mass: 0.5 });
  const smoothGlareX = useSpring(glareX, { stiffness: 220, damping: 26 });
  const smoothGlareY = useSpring(glareY, { stiffness: 220, damping: 26 });

  const tiltX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const tiltY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);

  const glareBg = useMotionTemplate`radial-gradient(280px circle at ${smoothGlareX}% ${smoothGlareY}%, rgba(255, 255, 255, 0.34) 0%, rgba(255, 255, 255, 0.1) 38%, transparent 72%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(rect.width, 1);
    const ny = (e.clientY - rect.top) / Math.max(rect.height, 1);
    rawX.set(nx - 0.5);
    rawY.set(ny - 0.5);
    glareX.set(nx * 100);
    glareY.set(ny * 100);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    rawX.set(0);
    rawY.set(0);
    glareX.set(50);
    glareY.set(50);
  };

  return (
    <motion.div
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={handlePointerLeave}
      animate={
        reducedMotion || hovered || flipped
          ? { y: 0 }
          : { y: [0, -6, 0] }
      }
      transition={
        reducedMotion || hovered || flipped
          ? { duration: 0.25 }
          : { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }
      }
      style={{ perspective: 1200 }}
      className="mx-auto w-full max-w-[430px]"
    >
      {/* Cursor-driven 3D Tilt Wrapper */}
      <motion.div
        style={
          reducedMotion
            ? undefined
            : { rotateX: tiltX, rotateY: tiltY, transformStyle: 'preserve-3d' }
        }
        whileHover={reducedMotion ? undefined : { scale: 1.02 }}
        whileTap={reducedMotion ? undefined : { scale: 0.985 }}
        transition={{ type: 'spring', stiffness: 280, damping: 24 }}
        className="w-full will-change-transform"
      >
        {/* 180deg Spring Flip Container */}
        <motion.div
          onClick={onToggleFlip}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onToggleFlip();
            }
          }}
          aria-pressed={flipped}
          aria-label={ariaLabel}
          animate={
            reducedMotion
              ? undefined
              : { rotateY: flipped ? 180 : 0 }
          }
          transition={{ type: 'spring', stiffness: 230, damping: 22, mass: 0.9 }}
          style={{ transformStyle: 'preserve-3d' }}
          className="relative grid w-full cursor-pointer select-none grid-cols-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38bdf8]"
        >
          {/* FRONT FACE */}
          <div
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'translateZ(1px)',
            }}
            className={`relative col-start-1 row-start-1 overflow-hidden ${
              reducedMotion && flipped ? 'pointer-events-none opacity-0' : 'opacity-100'
            }`}
          >
            {front}
            {!reducedMotion && (
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-200"
                style={{
                  opacity: hovered ? 1 : 0,
                  background: glareBg,
                }}
              />
            )}
          </div>

          {/* BACK FACE */}
          <div
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg) translateZ(1px)',
            }}
            className={`relative col-start-1 row-start-1 overflow-hidden ${
              reducedMotion && !flipped ? 'pointer-events-none opacity-0' : 'opacity-100'
            }`}
          >
            {back}
            {!reducedMotion && (
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-200"
                style={{
                  opacity: hovered ? 0.75 : 0,
                  background: glareBg,
                }}
              />
            )}
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
