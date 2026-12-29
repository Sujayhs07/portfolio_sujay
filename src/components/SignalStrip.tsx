import { ArrowRight, EnvelopeSimple, GithubLogo, LinkedinLogo } from '@phosphor-icons/react';
import { portfolioData } from '../data/portfolioData';
import { Magnet } from './reactbits/Magnet';
import { ScrollVelocity } from './reactbits/ScrollVelocity';

interface SignalStripProps {
  onContinue: () => void;
}

export function SignalStrip({ onContinue }: SignalStripProps) {
  return (
    <footer className="w-full shrink-0 border-t-4 border-[#0b0e17] bg-[#facc15] text-[#0b0e17]">
      {/* React Bits ScrollVelocity Comic Ticker */}
      <div className="border-b-2 border-[#0b0e17] bg-[#0b0e17] py-1.5 font-mono text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#facc15]">
        <ScrollVelocity
          velocity={26}
          texts={[
            'SUJAY H S',
            'AI & FULL-STACK ENGINEER',
            '6 GITHUB SYSTEMS',
            'PYTHON · TYPESCRIPT · REACT BITS',
            'CLICK ANYWHERE FOR SPARKS',
          ]}
        />
      </div>

      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-8 lg:px-14">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] font-bold">
          <span>
            © {portfolioData.brand.year} {portfolioData.brand.name}
          </span>
          <span className="hidden opacity-40 sm:inline">/</span>
          <span className="hidden sm:inline">AI &amp; FULL-STACK SOFTWARE ENGINEER</span>
        </div>

        <nav aria-label="Footer social links" className="flex flex-wrap items-center gap-4 font-mono text-[11px] font-extrabold">
          <a
            href="https://github.com/Sujayhs07"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 transition-transform hover:-translate-y-0.5"
          >
            <GithubLogo size={15} weight="bold" />
            <span>GITHUB</span>
          </a>
          <a
            href="https://www.linkedin.com/in/sujay-h-s/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 transition-transform hover:-translate-y-0.5"
          >
            <LinkedinLogo size={15} weight="bold" />
            <span>LINKEDIN</span>
          </a>
          <a
            href={`mailto:${portfolioData.contactSection.email}`}
            className="hidden items-center gap-1.5 transition-transform hover:-translate-y-0.5 sm:inline-flex"
          >
            <EnvelopeSimple size={15} weight="bold" />
            <span>{portfolioData.contactSection.email}</span>
          </a>
        </nav>

        <Magnet strength={0.22}>
          <button
            type="button"
            onClick={onContinue}
            className="inline-flex items-center gap-1.5 border-2 border-[#0b0e17] bg-[#ed3d43] px-3.5 py-1.5 font-mono text-[11px] font-black uppercase tracking-[0.12em] text-white shadow-[3px_3px_0_#0b0e17] transition-transform hover:-translate-y-0.5"
          >
            <span>NEXT ISSUE: WORK</span>
            <ArrowRight size={13} weight="bold" />
          </button>
        </Magnet>
      </div>
    </footer>
  );
}
