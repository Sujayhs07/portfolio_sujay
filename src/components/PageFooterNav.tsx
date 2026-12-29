import { ArrowLeft, ArrowRight } from '@phosphor-icons/react';
import { portfolioData } from '../data/portfolioData';
import type { PageId } from './ComicSmashTransition';
import { Magnet } from './reactbits/Magnet';

interface PageFooterNavProps {
  prevPage: { id: PageId; label: string };
  nextPage?: { id: PageId; label: string };
  onNavigate: (page: PageId) => void;
}

export function PageFooterNav({ prevPage, nextPage, onNavigate }: PageFooterNavProps) {
  return (
    <div className="mt-auto">
      <div className="border-t-4 border-[#0b0e17] bg-[#faf6ea] px-4 py-5 text-[#0b0e17] sm:px-8 lg:px-14">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4">
          <Magnet strength={0.2}>
            <button
              type="button"
              onClick={() => onNavigate(prevPage.id)}
              className="inline-flex items-center gap-2 border-3 border-[#0b0e17] bg-white px-4 py-2.5 font-mono text-xs font-black uppercase tracking-[0.1em] text-[#0b0e17] shadow-[4px_4px_0_#0b0e17] transition-transform hover:-translate-y-0.5 active:translate-y-0.5"
            >
              <ArrowLeft size={14} weight="bold" />
              <span>{prevPage.label}</span>
            </button>
          </Magnet>

          {nextPage && (
            <Magnet strength={0.2}>
              <button
                type="button"
                onClick={() => onNavigate(nextPage.id)}
                className="inline-flex items-center gap-2 border-3 border-[#0b0e17] bg-[#ed3d43] px-5 py-2.5 font-mono text-xs font-black uppercase tracking-[0.1em] text-white shadow-[4px_4px_0_#0b0e17] transition-transform hover:-translate-y-0.5 active:translate-y-0.5"
              >
                <span>{nextPage.label}</span>
                <ArrowRight size={14} weight="bold" />
              </button>
            </Magnet>
          )}
        </div>
      </div>

      <footer className="border-t-3 border-[#0b0e17] bg-[#0b0e17] px-4 py-4 text-white sm:px-8 lg:px-14">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 font-mono text-[11px]">
          <p className="font-bold text-[#facc15]">{portfolioData.brand.footerTagline}</p>
          <p className="text-slate-400">COMIC EDITION · REACT BITS · {portfolioData.brand.year}</p>
        </div>
      </footer>
    </div>
  );
}
