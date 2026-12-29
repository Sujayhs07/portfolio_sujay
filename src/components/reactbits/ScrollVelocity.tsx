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
 * React Bits ScrollVelocity: continuous kinetic marquee that accelerates with scroll speed.
 */
export function ScrollVelocity({
  texts,
  velocity = 42,
  className = '',
}: ScrollVelocityProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 360 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 3], { clamp: false });
  const directionRef = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reducedMotion) return;
    let moveBy = directionRef.current * velocity * (delta / 1000);
    const vf = velocityFactor.get();
    if (vf < 0) directionRef.current = -1;
    else if (vf > 0) directionRef.current = 1;
    moveBy += directionRef.current * moveBy * Math.min(Math.abs(vf), 4);

    const next = baseX.get() - moveBy;
    baseX.set(next <= -50 ? next + 50 : next >= 0 ? next - 50 : next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);
  const line = texts.join('  ★  ');

  if (reducedMotion) {
    return (
      <div className={`overflow-hidden whitespace-nowrap ${className}`}>
        <span>{line}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <motion.div className="flex w-max will-change-transform" style={{ x }}>
        <span className="shrink-0 pr-8">{line} ★ </span>
        <span className="shrink-0 pr-8" aria-hidden="true">
          {line} ★{' '}
        </span>
      </motion.div>
    </div>
  );
}
