import { ArrowDownRight } from '@phosphor-icons/react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { HeroNanoStage } from './three/HeroNanoStage';

interface HeroSectionProps {
  onExploreProjects: () => void;
}

export function HeroSection({ onExploreProjects }: HeroSectionProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const [faceRevealed, setFaceRevealed] = useState(false);
  const [surgeCount, setSurgeCount] = useState(0);
  const suitBoxRef = useRef<HTMLDivElement>(null);

  // Tilt parallax across hero
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 140, damping: 20 });
  const smoothY = useSpring(rawY, { stiffness: 140, damping: 20 });

  const suitRotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const suitRotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
  const suitShiftX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const wordShiftX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);

  // Cursor X-Ray Nanotech Armor-Dissolve Reveal (zero React re-renders on move)
  const rawLensX = useMotionValue(0);
  const rawLensY = useMotionValue(0);
  const rawLensRadius = useMotionValue(0);
  const rawLensAlpha = useMotionValue(0);

  const lensX = useSpring(rawLensX, { stiffness: 280, damping: 28 });
  const lensY = useSpring(rawLensY, { stiffness: 280, damping: 28 });
  const lensRadius = useSpring(rawLensRadius, { stiffness: 260, damping: 26 });
  const lensAlpha = useSpring(rawLensAlpha, { stiffness: 240, damping: 24 });

  const armorInverseMask = useMotionTemplate`radial-gradient(circle ${lensRadius}px at ${lensX}px ${lensY}px, transparent 0%, transparent 52%, rgba(0, 0, 0, 0.5) 78%, black 100%)`;
  const underBodyRevealMask = useMotionTemplate`radial-gradient(circle ${lensRadius}px at ${lensX}px ${lensY}px, black 0%, black 58%, rgba(0, 0, 0, 0.45) 82%, transparent 100%)`;
  const ringLeft = useMotionTemplate`${lensX}px`;
  const ringTop = useMotionTemplate`${lensY}px`;
  const ringSize = useTransform(lensRadius, (r) => Math.max(0, r * 1.72));

  useEffect(() => {
    const box = suitBoxRef.current;
    if (!box) return;
    if (!faceRevealed) {
      rawLensRadius.set(0);
      rawLensAlpha.set(0);
      return;
    }

    const syncFaceLens = () => {
      const rect = box.getBoundingClientRect();
      rawLensX.set(rect.width * 0.496);
      rawLensY.set(rect.height * 0.175);
      rawLensRadius.set(96);
      rawLensAlpha.set(1);
    };

    syncFaceLens();
    const ro = new ResizeObserver(syncFaceLens);
    ro.observe(box);
    return () => ro.disconnect();
  }, [faceRevealed, rawLensX, rawLensY, rawLensRadius, rawLensAlpha]);

  const handleSuitPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const box = suitBoxRef.current;
    if (!box) return;
    const rect = box.getBoundingClientRect();
    const localX = e.clientX - rect.left;
    const localY = e.clientY - rect.top;
    const nx = localX / Math.max(rect.width, 1);
    const ny = localY / Math.max(rect.height, 1);

    const inHeadRegion = nx >= 0.38 && nx <= 0.62 && ny >= 0.0 && ny <= 0.35;
    const inTorsoRegion = nx >= 0.16 && nx <= 0.84 && ny >= 0.31 && ny <= 1.0;

    if (inHeadRegion || inTorsoRegion) {
      rawLensX.set(localX);
      rawLensY.set(localY);
      rawLensRadius.set(112);
      rawLensAlpha.set(1);
    } else if (!faceRevealed) {
      rawLensRadius.set(0);
      rawLensAlpha.set(0);
    }
  };

  const handleSuitPointerLeave = () => {
    if (faceRevealed) {
      const box = suitBoxRef.current;
      if (box) {
        const rect = box.getBoundingClientRect();
        rawLensX.set(rect.width * 0.496);
        rawLensY.set(rect.height * 0.175);
        rawLensRadius.set(96);
        rawLensAlpha.set(1);
      }
    } else {
      rawLensRadius.set(0);
      rawLensAlpha.set(0);
    }
  };

  const triggerSurge = useCallback(() => {
    setSurgeCount((c) => c + 1);
  }, []);

  return (
    <section
      id="top"
      onPointerMove={(e) => {
        if (reducedMotion) return;
        const rect = e.currentTarget.getBoundingClientRect();
        rawX.set((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5);
        rawY.set((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5);
      }}
      onPointerLeave={() => {
        rawX.set(0);
        rawY.set(0);
      }}
      className="hero-emerald-stage relative flex flex-1 w-full flex-col justify-between overflow-hidden px-4 pt-5 sm:px-8 lg:px-16"
    >
      {/* Top centered eyebrow matching Figma 3:3 */}
      <motion.p
        initial={reducedMotion ? false : { opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 text-center font-mono text-[11px] font-semibold uppercase tracking-[0.26em] text-[#cbd5e1]"
      >
        {portfolioData.brand.heroEyebrow}
      </motion.p>

      {/* Center Stage: Giant Display Wordmark behind Mark 50 Half-Body Nano Suit */}
      <div className="perspective-stage relative mx-auto flex w-full max-w-[1400px] flex-1 items-end justify-center pt-2">
        <motion.h1
          style={reducedMotion ? undefined : { x: wordShiftX }}
          initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute inset-x-0 top-[23%] z-0 flex -translate-y-1/2 select-none items-center justify-center whitespace-nowrap text-center font-display text-[19vw] leading-[0.86] tracking-[-0.02em] text-[#f2f0e6] sm:text-[15.5vw] lg:text-[13.4rem]"
        >
          {portfolioData.brand.heroWordmark}
        </motion.h1>

        {/* Three.js 3D Holographic Rings, Particles & Reactor Shockwave Layer */}
        <div className="pointer-events-none absolute inset-0 z-10">
          <HeroNanoStage
            faceRevealed={faceRevealed}
            surgeCount={surgeCount}
            reducedMotion={reducedMotion}
          />
        </div>

        {/* Interactive 3D Parallax Half-Body Mark 50 Suit with Cursor X-Ray Reveal Underneath */}
        <motion.div
          onClick={triggerSurge}
          role="button"
          tabIndex={0}
          aria-label="Interactive Mark 50 Nano Suit. Hover over armor to reveal person underneath, click to surge Arc Reactor."
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              triggerSurge();
            }
          }}
          style={
            reducedMotion
              ? undefined
              : {
                  rotateY: suitRotateY,
                  rotateX: suitRotateX,
                  x: suitShiftX,
                  transformStyle: 'preserve-3d',
                }
          }
          whileTap={reducedMotion ? undefined : { scale: 0.99 }}
          className="group relative z-20 -mb-6 flex h-[70dvh] max-h-[660px] min-h-[380px] origin-bottom cursor-pointer items-end justify-center select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400"
        >
          <div
            ref={suitBoxRef}
            onPointerMove={handleSuitPointerMove}
            onPointerLeave={handleSuitPointerLeave}
            className="relative h-full"
          >
            {/* Under-Armor Half-Body Photo (only visible inside cursor reveal window) */}
            <motion.img
              src={portfolioData.brand.heroUnderArmorSrc}
              alt="Creator half-body fitted beneath Mark 50 armor"
              draggable={false}
              style={{
                maskImage: underBodyRevealMask,
                WebkitMaskImage: underBodyRevealMask,
              }}
              className="pointer-events-none absolute inset-0 z-10 block h-full w-full object-contain object-bottom"
            />

            {/* Top Mark 50 Armor (dissolves inside cursor reveal window) */}
            <motion.img
              src={portfolioData.brand.heroImageSrc}
              alt="Mark 50 Bleeding Edge Nano Suit half-body portrait"
              draggable={false}
              style={{
                maskImage: armorInverseMask,
                WebkitMaskImage: armorInverseMask,
              }}
              className="relative z-20 block h-full w-auto object-contain object-bottom drop-shadow-[0_24px_48px_rgba(0,0,0,0.8)]"
            />

            {/* Chest Inverted-Triangle Arc Reactor Pulse Glow (46.3%, 55.7%) */}
            <motion.span
              key={surgeCount}
              initial={{ scale: 0.75, opacity: 0.95 }}
              animate={
                reducedMotion
                  ? { scale: 1, opacity: 0.45 }
                  : { scale: [0.95, 1.55, 1], opacity: [0.9, 0.35, 0.55] }
              }
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              aria-hidden="true"
              className="pointer-events-none absolute left-[46.3%] top-[55.7%] z-30 size-14 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300/60 blur-md"
            />

            {/* Cursor-Tracking Stark Nanotech Scanner Ring */}
            <motion.div
              aria-hidden="true"
              style={{
                left: ringLeft,
                top: ringTop,
                width: ringSize,
                height: ringSize,
                opacity: lensAlpha,
              }}
              className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/80 shadow-[0_0_24px_rgba(56,189,248,0.65)]"
            >
              <span className="absolute inset-2 rounded-full border border-dashed border-emerald-300/70" />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Interactive HUD Controls matching Figma 3:3 */}
      <div className="pointer-events-none absolute inset-x-0 bottom-7 z-30 px-4 sm:px-8 lg:px-16">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4">
          <button
            type="button"
            onClick={onExploreProjects}
            className="pointer-events-auto inline-flex items-center gap-2.5 border border-white/25 bg-[#0b101a]/80 px-5 py-3 text-sm font-medium text-white backdrop-blur-sm transition-all duration-150 hover:border-cyan-400/60 hover:bg-[#0b101a] active:scale-[0.98]"
          >
            <span className="whitespace-nowrap">{portfolioData.brand.heroCtaLabel}</span>
            <ArrowDownRight size={16} weight="bold" />
          </button>

          <button
            type="button"
            onClick={() => setFaceRevealed((prev) => !prev)}
            aria-pressed={faceRevealed}
            className="pointer-events-auto inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-[#0b101a]/85 px-4 py-2.5 text-xs font-medium text-[#f2f0e6] backdrop-blur-sm transition-all duration-150 hover:border-emerald-400/60 hover:text-white active:scale-[0.98]"
          >
            <span
              className={`size-2 rounded-full transition-colors ${
                faceRevealed ? 'bg-cyan-400' : 'bg-emerald-400'
              }`}
              aria-hidden="true"
            />
            <span className="whitespace-nowrap">
              {faceRevealed
                ? portfolioData.brand.faceToggleOpenLabel
                : portfolioData.brand.faceToggleClosedLabel}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
