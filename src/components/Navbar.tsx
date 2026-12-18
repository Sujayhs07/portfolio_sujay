import { List, X } from '@phosphor-icons/react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import type { PageId } from './MarvelPageTransition';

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
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0b101a]/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between px-4 sm:px-8 lg:px-16">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="group flex items-center gap-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315dff]"
        >
          <span className="flex size-10 shrink-0 items-center justify-center bg-[#ed3d43] text-base font-bold text-white transition-transform duration-200 group-hover:scale-105">
            {portfolioData.brand.markLetter}
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-[15px] font-bold tracking-tight text-white">
              {portfolioData.brand.name}
            </span>
            <span className="font-mono text-[10px] tracking-[0.12em] text-[#9aa5b7]">
              {portfolioData.brand.descriptor}
            </span>
          </span>
        </button>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          <button
            type="button"
            onClick={() => handleNav('home')}
            aria-current={activePage === 'home' ? 'page' : undefined}
            className={`relative whitespace-nowrap py-2 text-xs font-bold tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315dff] ${
              activePage === 'home' ? 'text-white' : 'text-[#9aa5b7] hover:text-white'
            }`}
          >
            HOME
            {activePage === 'home' && (
              <motion.span
                layoutId={reducedMotion ? undefined : 'nav-active-bar'}
                className="absolute inset-x-0 bottom-0 h-[2px] bg-[#ed3d43]"
              />
            )}
          </button>

          {portfolioData.navLinks.map((item) => {
            const pageId = item.id as PageId;
            const isActive = activePage === pageId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(pageId)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative whitespace-nowrap py-2 text-xs font-bold tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315dff] ${
                  isActive ? 'text-white' : 'text-[#9aa5b7] hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId={reducedMotion ? undefined : 'nav-active-bar'}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#ed3d43]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="flex size-10 items-center justify-center border border-white/15 text-white transition-colors hover:border-white/40 md:hidden"
        >
          {mobileOpen ? <X size={20} weight="bold" /> : <List size={20} weight="bold" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-[#0b101a] px-4 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-2">
            <li>
              <button
                type="button"
                onClick={() => handleNav('home')}
                className={`block w-full py-2 text-left text-xs font-bold tracking-[0.14em] ${
                  activePage === 'home' ? 'text-[#ed3d43]' : 'text-[#e5e9f2]'
                }`}
              >
                HOME
              </button>
            </li>
            {portfolioData.navLinks.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleNav(item.id as PageId)}
                  className={`block w-full py-2 text-left text-xs font-bold tracking-[0.14em] ${
                    activePage === item.id ? 'text-[#ed3d43]' : 'text-[#e5e9f2]'
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
