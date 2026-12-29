import { List, X } from '@phosphor-icons/react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import type { PageId } from './ComicSmashTransition';
import { Magnet } from './reactbits/Magnet';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const reducedMotion = Boolean(useReducedMotion());

  const handleNav = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 border-b-4 border-black bg-[#090d16]/95 text-white backdrop-blur-md">
      <div className="mx-auto flex h-[74px] max-w-[1400px] items-center justify-between px-4 sm:px-8 lg:px-14">
        <Magnet strength={0.22}>
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="group flex items-center gap-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38bdf8]"
          >
            <span className="flex size-11 shrink-0 items-center justify-center border-3 border-black bg-[#ed3d43] font-display text-xl text-white shadow-[-3px_3px_0_#38bdf8,3px_3px_0_#facc15] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:rotate-[-4deg]">
              {portfolioData.brand.markLetter}
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-lg tracking-wide text-white">
                {portfolioData.brand.name}
              </span>
              <span className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#38bdf8]">
                SPIDER-VERSE NOIR · #{portfolioData.brand.year}
              </span>
            </span>
          </button>
        </Magnet>

        <nav aria-label="Primary navigation" className="hidden items-center gap-2.5 md:flex">
          {[{ id: 'home', label: 'HOME' }, ...portfolioData.navLinks].map((item) => {
            const pageId = item.id as PageId;
            const isActive = activePage === pageId;
            return (
              <Magnet key={item.id} strength={0.18} padding={20}>
                <button
                  type="button"
                  onClick={() => handleNav(pageId)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative whitespace-nowrap border-2 px-3.5 py-1.5 font-mono text-xs font-extrabold tracking-[0.1em] transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38bdf8] ${
                    isActive
                      ? 'border-black bg-[#facc15] text-[#090d16] shadow-[-2px_2px_0_#38bdf8,3px_3px_0_#ed3d43]'
                      : 'border-white/15 bg-[#111827] text-slate-200 hover:border-[#38bdf8] hover:text-white'
                  }`}
                >
                  {isActive && !reducedMotion && (
                    <motion.span
                      layoutId="comic-nav-dot"
                      className="mr-1.5 inline-block size-2 rounded-full bg-[#ed3d43]"
                    />
                  )}
                  {item.label}
                </button>
              </Magnet>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="flex size-10 items-center justify-center border-2 border-black bg-[#facc15] text-[#090d16] shadow-[3px_3px_0_#ed3d43] md:hidden"
        >
          {mobileOpen ? <X size={20} weight="bold" /> : <List size={20} weight="bold" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t-3 border-black bg-[#090d16] px-4 py-4 md:hidden"
        >
          <ul className="grid grid-cols-2 gap-2">
            {[{ id: 'home', label: 'HOME' }, ...portfolioData.navLinks].map((item) => {
              const isActive = activePage === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNav(item.id as PageId)}
                    className={`block w-full border-2 border-black px-3 py-2 text-left font-mono text-xs font-extrabold tracking-[0.1em] ${
                      isActive
                        ? 'bg-[#facc15] text-[#090d16] shadow-[3px_3px_0_#ed3d43]'
                        : 'bg-[#111827] text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
