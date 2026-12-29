import { motion, useReducedMotion } from 'motion/react';

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  by?: 'chars' | 'words';
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
}

/**
 * React Bits SplitText: staggers characters or words into view with springy comic punch.
 */
export function SplitText({
  text,
  className = '',
  delay = 0,
  stagger = 0.03,
  by = 'chars',
  as = 'span',
}: SplitTextProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const Tag = motion[as];

  if (reducedMotion) {
    const PlainTag = as;
    return <PlainTag className={className}>{text}</PlainTag>;
  }

  const tokens = by === 'words' ? text.split(' ') : Array.from(text);

  return (
    <Tag
      className={`inline-block ${className}`}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren: delay,
            staggerChildren: stagger,
          },
        },
      }}
    >
      {tokens.map((token, idx) => (
        <motion.span
          key={`${token}-${idx}`}
          className="inline-block"
          variants={{
            hidden: { opacity: 0, y: 26, rotate: -4, scale: 0.9 },
            visible: {
              opacity: 1,
              y: 0,
              rotate: 0,
              scale: 1,
              transition: {
                type: 'spring',
                stiffness: 340,
                damping: 22,
              },
            },
          }}
        >
          {token === ' ' ? '\u00A0' : token}
          {by === 'words' && idx < tokens.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </Tag>
  );
}
