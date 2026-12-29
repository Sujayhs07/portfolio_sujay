import { List, Moon, Sun, X } from '@phosphor-icons/react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import type { ThemeMode } from '../hooks/useTheme';
import type { PageId } from './ComicSmashTransition';
import { Magnet } from './reactbits/Magnet';

interface NavbarProps {
  activePage: PageId;
  theme: ThemeMode;
  onToggleTheme: (originEl: HTMLElement) => void;
  onNavigate: (page: PageId) => void;
}

export function Navbar({ activePage, theme, onToggleTheme, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const reducedMotion = Boolean(useReducedMotion());
  const isLight = theme === 'light';

  const handleNav = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b-4 border-black backdrop-blur-md transition-colors duration-300 ${
        isLight ? 'bg-white/95 text-[#090d16]' : 'bg-[#090d16]/95 text-white'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1400px] items-center justify-between gap-2 px-3.5 sm:h-[74px] sm:px-8 lg:px-14">
        <Magnet strength={0.22}>
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="group flex min-w-0 items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38bdf8] sm:gap-3.5"
          >
            <span
              className={`size-10 shrink-0 overflow-hidden border-3 border-black bg-[#090d16] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:rotate-[-4deg] sm:size-11 ${
                isLight
                  ? 'shadow-[-3px_3px_0_#06b6d4,3px_3px_0_#ed3d43]'
                  : 'shadow-[-3px_3px_0_#38bdf8,3px_3px_0_#facc15]'
              }`}
            >
              <img
                src={portfolioData.brand.avatarImageSrc}
                alt="Sujay H S comic avatar"
                className="h-full w-full object-cover object-top"
              />
            </span>
            <span className="flex min-w-0 flex-col leading-tight">
              <span className="whitespace-nowrap font-display text-base tracking-wide sm:text-lg">
                {portfolioData.brand.name}
              </span>
              <span
                className={`truncate font-mono text-[9px] font-bold tracking-[0.1em] sm:text-[10px] sm:tracking-[0.14em] ${
                  isLight ? 'text-[#0284c7]' : 'text-[#38bdf8]'
                }`}
              >
                {portfolioData.brand.descriptor}
              </span>
            </span>
          </button>
        </Magnet>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <nav aria-label="Primary navigation" className="hidden items-center gap-2.5 lg:flex">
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
                        ? isLight
                          ? 'border-black bg-[#ed3d43] text-white shadow-[-2px_2px_0_#06b6d4,3px_3px_0_#090d16]'
                          : 'border-black bg-[#facc15] text-[#090d16] shadow-[-2px_2px_0_#38bdf8,3px_3px_0_#ed3d43]'
                        : isLight
                          ? 'border-black/20 bg-slate-50 text-[#090d16] hover:border-black hover:bg-white'
                          : 'border-white/15 bg-[#111827] text-slate-200 hover:border-[#38bdf8] hover:text-white'
                    }`}
                  >
                    {isActive && !reducedMotion && (
                      <motion.span
                        layoutId="comic-nav-dot"
                        className={`mr-1.5 inline-block size-2 rounded-full ${
                          isLight ? 'bg-white' : 'bg-[#ed3d43]'
                        }`}
                      />
                    )}
                    {item.label}
                  </button>
                </Magnet>
              );
            })}
          </nav>

          {/* Animated Dark <-> Light Theme Toggle */}
          <Magnet strength={0.22} padding={16}>
            <button
              type="button"
              onClick={(e) => onToggleTheme(e.currentTarget)}
              aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
              title={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
              className={`relative flex size-9 items-center justify-center overflow-hidden border-2 border-black transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38bdf8] sm:size-10 ${
                isLight
                  ? 'bg-[#090d16] text-[#38bdf8] shadow-[-2px_2px_0_#06b6d4,3px_3px_0_#ed3d43]'
                  : 'bg-white text-[#ed3d43] shadow-[-2px_2px_0_#38bdf8,3px_3px_0_#ed3d43]'
              }`}
            >
              <Sun
                size={18}
                weight="bold"
                className={`absolute transition-all duration-300 ${
                  isLight ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'
                }`}
              />
              <Moon
                size={18}
                weight="bold"
                className={`absolute transition-all duration-300 ${
                  isLight ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'
                }`}
              />
            </button>
          </Magnet>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`flex size-9 items-center justify-center border-2 border-black shadow-[3px_3px_0_#ed3d43] sm:size-10 lg:hidden ${
              isLight ? 'bg-white text-[#090d16]' : 'bg-[#facc15] text-[#090d16]'
            }`}
          >
            {mobileOpen ? <X size={20} weight="bold" /> : <List size={20} weight="bold" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className={`border-t-3 border-black px-4 py-4 lg:hidden ${
            isLight ? 'bg-white' : 'bg-[#090d16]'
          }`}
        >
          <ul className="grid grid-cols-2 gap-2">
            {[{ id: 'home', label: 'HOME' }, ...portfolioData.navLinks].map((item) => {
              const isActive = activePage === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNav(item.id as PageId)}
                    className={`block w-full border-2 border-black px-3 py-2.5 text-left font-mono text-xs font-extrabold tracking-[0.1em] ${
                      isActive
                        ? isLight
                          ? 'bg-[#ed3d43] text-white shadow-[3px_3px_0_#06b6d4]'
                          : 'bg-[#facc15] text-[#090d16] shadow-[3px_3px_0_#ed3d43]'
                        : isLight
                          ? 'bg-slate-50 text-[#090d16]'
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
