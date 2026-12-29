import { useState, type ReactNode } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  spotlightColor?: string;
  className?: string;
}

/**
 * React Bits SpotlightCard: renders a smooth radial spotlight under the cursor.
 */
export function SpotlightCard({
  children,
  spotlightColor = 'rgba(250, 204, 21, 0.18)',
  className = '',
}: SpotlightCardProps) {
  const [pos, setPos] = useState({ x: 0, y: 0, active: false });

  return (
    <div
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
      }}
      onPointerLeave={() => setPos((prev) => ({ ...prev, active: false }))}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 75%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
