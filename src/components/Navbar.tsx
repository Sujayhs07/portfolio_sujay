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
    <header className="sticky top-0 z-40 border-b-4 border-[#0b0e17] bg-[#faf6ea] text-[#0b0e17]">
      <div className="mx-auto flex h-[74px] max-w-[1400px] items-center justify-between px-4 sm:px-8 lg:px-14">
        <Magnet strength={0.22}>
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="group flex items-center gap-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ed3d43]"
          >
            <span className="flex size-11 shrink-0 items-center justify-center border-3 border-[#0b0e17] bg-[#ed3d43] font-display text-xl text-white shadow-[3px_3px_0_#0b0e17] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:rotate-[-4deg]">
              {portfolioData.brand.markLetter}
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-lg tracking-wide text-[#0b0e17]">
                {portfolioData.brand.name}
              </span>
              <span className="font-mono text-[10px] font-bold tracking-[0.12em] text-[#ed3d43]">
                ISSUE #{portfolioData.brand.year} · COMIC EDITION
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
                  className={`relative whitespace-nowrap border-2 px-3.5 py-1.5 font-mono text-xs font-extrabold tracking-[0.1em] transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563eb] ${
                    isActive
                      ? 'border-[#0b0e17] bg-[#facc15] text-[#0b0e17] shadow-[3px_3px_0_#0b0e17]'
                      : 'border-transparent text-[#0b0e17] hover:border-[#0b0e17] hover:bg-white'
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
          className="flex size-10 items-center justify-center border-3 border-[#0b0e17] bg-[#facc15] text-[#0b0e17] shadow-[3px_3px_0_#0b0e17] md:hidden"
        >
          {mobileOpen ? <X size={20} weight="bold" /> : <List size={20} weight="bold" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t-3 border-[#0b0e17] bg-[#faf6ea] px-4 py-4 md:hidden"
        >
          <ul className="grid grid-cols-2 gap-2">
            {[{ id: 'home', label: 'HOME' }, ...portfolioData.navLinks].map((item) => {
              const isActive = activePage === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNav(item.id as PageId)}
                    className={`block w-full border-2 border-[#0b0e17] px-3 py-2 text-left font-mono text-xs font-extrabold tracking-[0.1em] ${
                      isActive
                        ? 'bg-[#facc15] text-[#0b0e17] shadow-[3px_3px_0_#0b0e17]'
                        : 'bg-white text-[#0b0e17]'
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
