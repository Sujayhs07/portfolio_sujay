import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';
import { useRef } from 'react';

interface ScrollVelocityProps {
  texts: string[];
  velocity?: number;
  className?: string;
}

/**
 * React Bits ScrollVelocity: slow, readable marquee that gently accelerates with scroll speed
 * and pauses on hover so visitors can read every item clearly.
 */
export function ScrollVelocity({
  texts,
  velocity = 3.5,
  className = '',
}: ScrollVelocityProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 360 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 2], { clamp: false });
  const directionRef = useRef(1);
  const pausedRef = useRef(false);

  useAnimationFrame((_, delta) => {
    if (reducedMotion || pausedRef.current) return;
    const clampedDelta = Math.min(delta, 50);
    let moveBy = directionRef.current * velocity * (clampedDelta / 1000);
    const vf = velocityFactor.get();
    if (vf < 0) directionRef.current = -1;
    else if (vf > 0) directionRef.current = 1;
    moveBy += directionRef.current * moveBy * Math.min(Math.abs(vf), 2.5);

    const next = baseX.get() - moveBy;
    const cycleSpan = 100 / 3;
    baseX.set(next <= -cycleSpan ? next + cycleSpan : next >= 0 ? next - cycleSpan : next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);
  const line = `${texts.join('  ★  ')}  ★  `;

  if (reducedMotion) {
    return (
      <div className={`overflow-hidden whitespace-nowrap ${className}`}>
        <span>{texts.join('  ★  ')}</span>
      </div>
    );
  }

  return (
    <div
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
      className={`overflow-hidden whitespace-nowrap ${className}`}
    >
      <motion.div className="flex w-max will-change-transform" style={{ x }}>
        <span className="shrink-0 pr-6">{line}</span>
        <span className="shrink-0 pr-6" aria-hidden="true">
          {line}
        </span>
        <span className="shrink-0 pr-6" aria-hidden="true">
          {line}
        </span>
      </motion.div>
    </div>
  );
}
