import { portfolioData } from '../data/portfolioData';

interface SignalStripProps {
  onContinue: () => void;
}

export function SignalStrip({ onContinue }: SignalStripProps) {
  return (
    <div className="w-full shrink-0 bg-[#ed3d43] px-4 py-3.5 text-white sm:px-8 lg:px-16">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-xs font-semibold tracking-[0.14em]">
          {portfolioData.signalStrip.left}
        </span>

        <p className="text-center text-sm font-bold tracking-[0.04em] sm:text-lg lg:text-xl">
          {portfolioData.signalStrip.center}
        </p>

        <button
          type="button"
          onClick={onContinue}
          className="font-mono text-xs font-semibold tracking-[0.14em] text-white underline-offset-4 hover:underline"
        >
          {portfolioData.signalStrip.right}
        </button>
      </div>
    </div>
  );
}
