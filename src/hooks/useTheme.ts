import { useCallback, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

export type ThemeMode = 'dark' | 'light';

const STORAGE_KEY = 'sujay-portfolio-theme';

interface ViewTransitionLike {
  finished: Promise<void>;
}

type DocumentWithViewTransition = Document & {
  startViewTransition?: (updateCallback: () => void) => ViewTransitionLike;
};

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return saved === 'light' || saved === 'dark' ? saved : 'dark';
}

function applyThemeToDocument(mode: ThemeMode) {
  const root = document.documentElement;
  if (mode === 'light') {
    root.classList.add('light');
    root.classList.remove('dark');
  } else {
    root.classList.add('dark');
    root.classList.remove('light');
  }
  window.localStorage.setItem(STORAGE_KEY, mode);
}

/**
 * Manages Dark (Spider-Verse Noir) <-> Light (Comic Print) theme state
 * with View Transitions API circular radial clip-path reveal from the toggle button.
 */
export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  const toggleTheme = useCallback(
    (originElement?: HTMLElement | null) => {
      const nextTheme: ThemeMode = theme === 'dark' ? 'light' : 'dark';
      const root = document.documentElement;
      const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const doc = document as DocumentWithViewTransition;

      if (reducedMotion || typeof doc.startViewTransition !== 'function') {
        applyThemeToDocument(nextTheme);
        setTheme(nextTheme);
        return;
      }

      const rect = originElement?.getBoundingClientRect();
      const cx = rect ? rect.left + rect.width / 2 : window.innerWidth - 40;
      const cy = rect ? rect.top + rect.height / 2 : 36;
      const radius = Math.hypot(
        Math.max(cx, window.innerWidth - cx),
        Math.max(cy, window.innerHeight - cy),
      );

      root.style.setProperty('--theme-cx', `${cx.toFixed(2)}px`);
      root.style.setProperty('--theme-cy', `${cy.toFixed(2)}px`);
      root.style.setProperty('--theme-r', `${radius.toFixed(2)}px`);
      root.setAttribute('data-theme-anim', '1');

      const transition = doc.startViewTransition(() => {
        flushSync(() => {
          applyThemeToDocument(nextTheme);
          setTheme(nextTheme);
        });
      });

      transition.finished.finally(() => {
        root.removeAttribute('data-theme-anim');
      });
    },
    [theme],
  );

  return { theme, toggleTheme };
}
