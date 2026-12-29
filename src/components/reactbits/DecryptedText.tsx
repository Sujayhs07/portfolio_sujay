import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*!?';

interface DecryptedTextProps {
  text: string;
  speed?: number;
  className?: string;
  triggerKey?: string | number;
}

/**
 * React Bits DecryptedText: cycles random comic/tech glyphs into the target string.
 */
export function DecryptedText({
  text,
  speed = 28,
  className = '',
  triggerKey = 0,
}: DecryptedTextProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (reducedMotion) return;

    let revealed = 0;
    const interval = window.setInterval(() => {
      revealed += 1;
      const next = text
        .split('')
        .map((char, idx) => {
          if (char === ' ') return ' ';
          if (idx < revealed) return char;
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join('');

      setDisplay(next);
      if (revealed >= text.length) {
        window.clearInterval(interval);
        setDisplay(text);
      }
    }, speed);

    return () => window.clearInterval(interval);
  }, [reducedMotion, speed, text, triggerKey]);

  return <span className={className}>{reducedMotion ? text : display}</span>;
}
