import { ArrowLeft, ArrowRight, EnvelopeSimple, GithubLogo, LinkedinLogo } from '@phosphor-icons/react';
import { portfolioData } from '../data/portfolioData';
import type { ThemeMode } from '../hooks/useTheme';
import type { PageId } from './ComicSmashTransition';
import { Magnet } from './reactbits/Magnet';

interface PageFooterNavProps {
  theme: ThemeMode;
  prevPage: { id: PageId; label: string };
  nextPage?: { id: PageId; label: string };
  onNavigate: (page: PageId) => void;
}

export function PageFooterNav({ theme, prevPage, nextPage, onNavigate }: PageFooterNavProps) {
  const isLight = theme === 'light';

  return (
    <div className="mt-auto">
      <div
        className={`border-t-4 border-black px-4 py-5 transition-colors duration-300 sm:px-8 lg:px-14 ${
          isLight ? 'bg-white text-[#090d16]' : 'bg-[#111827] text-white'
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4">
          <Magnet strength={0.2}>
            <button
              type="button"
              onClick={() => onNavigate(prevPage.id)}
              className={`inline-flex items-center gap-2 border-2 px-4 py-2.5 font-mono text-xs font-black uppercase tracking-[0.1em] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 ${
                isLight
                  ? 'border-black bg-slate-50 text-[#090d16] shadow-[4px_4px_0_#06b6d4]'
                  : 'border-white/25 bg-[#090d16] text-white shadow-[4px_4px_0_#38bdf8]'
              }`}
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
                className={`inline-flex items-center gap-2 border-3 border-black bg-[#ed3d43] px-5 py-2.5 font-mono text-xs font-black uppercase tracking-[0.1em] text-white transition-transform hover:-translate-y-0.5 active:translate-y-0.5 ${
                  isLight
                    ? 'shadow-[-3px_3px_0_#06b6d4,4px_4px_0_#090d16]'
                    : 'shadow-[-3px_3px_0_#38bdf8,4px_4px_0_#facc15]'
                }`}
              >
                <span>{nextPage.label}</span>
                <ArrowRight size={14} weight="bold" />
              </button>
            </Magnet>
          )}
        </div>
      </div>

      <footer
        className={`border-t-2 border-black px-4 py-4 sm:px-8 lg:px-14 ${
          isLight ? 'bg-[#090d16] text-white' : 'bg-[#060911] text-white'
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 font-mono text-[11px]">
          <p className={`font-bold ${isLight ? 'text-[#38bdf8]' : 'text-[#facc15]'}`}>
            {portfolioData.brand.footerTagline}
          </p>

          <nav aria-label="Footer channels" className="flex flex-wrap items-center gap-4 font-bold text-slate-200">
            <a
              href="https://github.com/Sujayhs07"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <GithubLogo size={14} weight="bold" />
              <span>GITHUB</span>
            </a>
            <a
              href="https://www.linkedin.com/in/sujay-h-s/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <LinkedinLogo size={14} weight="bold" />
              <span>LINKEDIN</span>
            </a>
            <a
              href={`mailto:${portfolioData.contactSection.email}`}
              className="hidden items-center gap-1.5 hover:text-white sm:inline-flex"
            >
              <EnvelopeSimple size={14} weight="bold" />
              <span>{portfolioData.contactSection.email}</span>
            </a>
          </nav>

          <p className="text-slate-400">
            AI · WEB3 · 3D · FULL-STACK · {portfolioData.brand.year}
          </p>
        </div>
      </footer>
    </div>
  );
}
