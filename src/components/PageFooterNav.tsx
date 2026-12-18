import { ArrowLeft, ArrowRight } from '@phosphor-icons/react';
import { portfolioData } from '../data/portfolioData';
import type { PageId } from './MarvelPageTransition';

interface PageFooterNavProps {
  prevPage: { id: PageId; label: string };
  nextPage?: { id: PageId; label: string };
  onNavigate: (page: PageId) => void;
}

export function PageFooterNav({ prevPage, nextPage, onNavigate }: PageFooterNavProps) {
  return (
    <div className="mt-auto">
      <div className="border-t border-white/10 bg-[#080b12] px-4 py-6 text-white sm:px-8 lg:px-16">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate(prevPage.id)}
            className="inline-flex items-center gap-2 border border-white/20 bg-white/5 px-4 py-2.5 font-mono text-xs font-bold tracking-[0.1em] text-white transition-all hover:border-white/50 hover:bg-white/10 active:scale-[0.98]"
          >
            <ArrowLeft size={14} weight="bold" />
            <span>{prevPage.label}</span>
          </button>

          {nextPage && (
            <button
              type="button"
              onClick={() => onNavigate(nextPage.id)}
              className="inline-flex items-center gap-2 bg-[#ed3d43] px-5 py-2.5 font-mono text-xs font-bold tracking-[0.1em] text-white transition-all hover:bg-[#dc2f35] active:scale-[0.98]"
            >
              <span>{nextPage.label}</span>
              <ArrowRight size={14} weight="bold" />
            </button>
          )}
        </div>
      </div>

      <footer className="border-t border-white/10 bg-[#0b101a] px-4 py-5 text-white sm:px-8 lg:px-16">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-[11px] font-bold text-white">
            {portfolioData.brand.footerTagline}
          </p>
          <p className="font-mono text-[10px] text-[#9aa5b7]">{portfolioData.brand.footerNote}</p>
        </div>
      </footer>
    </div>
  );
}
