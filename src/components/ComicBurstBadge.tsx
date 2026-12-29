interface ComicBurstBadgeProps {
  label: string;
  bgColor?: string;
  textColor?: string;
  className?: string;
}

/**
 * Reusable jagged comic-book starburst sticker for POW / LIVE / ISSUE badges.
 */
export function ComicBurstBadge({
  label,
  bgColor = '#facc15',
  textColor = '#0b0e17',
  className = '',
}: ComicBurstBadgeProps) {
  return (
    <div className={`relative inline-flex items-center justify-center select-none ${className}`}>
      <svg
        viewBox="0 0 120 72"
        className="h-full w-full drop-shadow-[3px_3px_0_#0b0e17]"
        aria-hidden="true"
      >
        <polygon
          points="60,3 73,19 96,7 91,27 116,26 99,42 117,56 93,57 98,70 74,60 60,70 47,58 26,69 30,52 5,55 22,40 4,26 29,25 22,8 46,18"
          fill={bgColor}
          stroke="#0b0e17"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className="absolute font-mono text-[10px] font-extrabold uppercase tracking-wider"
        style={{ color: textColor }}
      >
        {label}
      </span>
    </div>
  );
}
