import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import type { ReactNode } from 'react';

interface TiltedCardProps {
  children: ReactNode;
  className?: string;
  rotateAmplitude?: number;
  scaleOnHover?: number;
}

/**
 * React Bits TiltedCard: 3D spring-damped perspective card tilt driven by cursor position.
 */
export function TiltedCard({
  children,
  className = '',
  rotateAmplitude = 10,
  scaleOnHover = 1.02,
}: TiltedCardProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springX = useSpring(rawX, { stiffness: 260, damping: 24, mass: 0.6 });
  const springY = useSpring(rawY, { stiffness: 260, damping: 24, mass: 0.6 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [rotateAmplitude, -rotateAmplitude]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-rotateAmplitude, rotateAmplitude]);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5);
    rawY.set((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5);
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div style={{ perspective: 900 }} className="h-full">
      <motion.div
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={reducedMotion ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
        whileHover={reducedMotion ? undefined : { scale: scaleOnHover }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        className={`h-full will-change-transform ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
}
