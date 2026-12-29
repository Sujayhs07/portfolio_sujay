import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';

interface RotatingTextProps {
  texts: string[];
  intervalMs?: number;
  className?: string;
}

/**
 * React Bits RotatingText: swaps comic role badges smoothly with crisp slide-and-pop motion.
 */
export function RotatingText({
  texts,
  intervalMs = 2400,
  className = '',
}: RotatingTextProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (texts.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % texts.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs, texts.length]);

  const current = texts[index] ?? texts[0] ?? '';

  if (reducedMotion) {
    return <span className={className}>{current}</span>;
  }

  return (
    <span className={`inline-flex overflow-hidden align-middle ${className}`}>
      <AnimatePresence mode="wait">
        <motion.span
          key={current}
          initial={{ y: 18, opacity: 0, rotate: -2 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: -18, opacity: 0, rotate: 2 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          className="inline-block"
        >
          {current}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
