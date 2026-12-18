import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { ElementSynthesisModal } from './components/ElementSynthesisModal';
import { HeroSection } from './components/HeroSection';
import { MarvelPageTransition, type PageId } from './components/MarvelPageTransition';
import { Navbar } from './components/Navbar';
import { PageFooterNav } from './components/PageFooterNav';
import { ProjectDetailSection } from './components/ProjectDetailSection';
import { ShelfSection } from './components/ShelfSection';
import { SignalStrip } from './components/SignalStrip';
import { WorkSection } from './components/WorkSection';
import { portfolioData, type ProjectItem } from './data/portfolioData';

const VALID_PAGES: PageId[] = ['home', 'work', 'project', 'about', 'shelf', 'contact'];

function readHashRoute(): { page: PageId; projectId: string | null } {
  const raw = window.location.hash.replace('#', '');
  if (raw.startsWith('project/')) {
    const pid = raw.slice('project/'.length);
    const exists = portfolioData.projects.some((p) => p.id === pid);
    return exists ? { page: 'project', projectId: pid } : { page: 'work', projectId: null };
  }
  const page = raw as PageId;
  return VALID_PAGES.includes(page) && page !== 'project'
    ? { page, projectId: null }
    : { page: 'home', projectId: null };
}

export default function App() {
  const reducedMotion = Boolean(useReducedMotion());
  const initialRoute = readHashRoute();
  const [activePage, setActivePage] = useState<PageId>(initialRoute.page);
  const [activeProjectId, setActiveProjectId] = useState<string>(
    initialRoute.projectId ?? portfolioData.projects[0].id,
  );
  const [transitionId, setTransitionId] = useState(0);
  const [synthesisOpen, setSynthesisOpen] = useState(false);

  const navigateTo = useCallback(
    (nextPage: PageId, withMarvelWipe = true, projectId?: string) => {
      if (projectId) setActiveProjectId(projectId);
      if (nextPage === activePage && !projectId) return;

      const applyRoute = () => {
        setActivePage(nextPage);
        const hash =
          nextPage === 'project' && projectId
            ? `#project/${projectId}`
            : nextPage === 'home'
              ? '#home'
              : `#${nextPage}`;
        window.history.replaceState(null, '', hash);
        window.scrollTo({ top: 0, behavior: 'auto' });
      };

      if (withMarvelWipe) {
        setTransitionId((id) => id + 1);
        window.setTimeout(applyRoute, reducedMotion ? 0 : 210);
      } else {
        applyRoute();
      }
    },
    [activePage, reducedMotion],
  );

  useEffect(() => {
    const onHashChange = () => {
      const route = readHashRoute();
      setActivePage(route.page);
      if (route.projectId) setActiveProjectId(route.projectId);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleOpenProjectDetail = useCallback(
    (project: ProjectItem) => {
      setSynthesisOpen(false);
      navigateTo('project', true, project.id);
    },
    [navigateTo],
  );

  const handleEnterAllWork = useCallback(() => {
    setSynthesisOpen(false);
    navigateTo('work', true);
  }, [navigateTo]);

  const activeProject =
    portfolioData.projects.find((p) => p.id === activeProjectId) ?? portfolioData.projects[0];

  return (
    <div
      className={`flex flex-col bg-[#0b101a] text-[#f2f0e6] ${
        activePage === 'home' ? 'h-[100dvh] overflow-hidden' : 'min-h-[100dvh]'
      }`}
    >
      <Navbar
        activePage={activePage === 'project' ? 'work' : activePage}
        onNavigate={(page) => navigateTo(page, true)}
      />

      <AnimatePresence mode="wait">
        {activePage === 'home' && (
          <motion.main
            key="page-home"
            initial={reducedMotion ? false : { opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0, scale: 0.99 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex min-h-0 flex-1 flex-col overflow-hidden"
          >
            <HeroSection onExploreProjects={() => setSynthesisOpen(true)} />
            <SignalStrip onContinue={() => navigateTo('work', true)} />
          </motion.main>
        )}

        {activePage === 'work' && (
          <motion.main
            key="page-work"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-1 flex-col"
          >
            <WorkSection onSelectProject={handleOpenProjectDetail} />
            <PageFooterNav
              prevPage={{ id: 'home', label: 'BACK TO ARMOR BAY' }}
              nextPage={{ id: 'about', label: 'NEXT // ABOUT PLAYER TWO' }}
              onNavigate={(p) => navigateTo(p, true)}
            />
          </motion.main>
        )}

        {activePage === 'project' && (
          <motion.main
            key={`page-project-${activeProject.id}`}
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-1 flex-col"
          >
            <ProjectDetailSection
              project={activeProject}
              onBackToWork={() => navigateTo('work', true)}
              onOpenExplore={() => setSynthesisOpen(true)}
              onSelectProject={(proj) => navigateTo('project', true, proj.id)}
            />
            <PageFooterNav
              prevPage={{ id: 'work', label: 'ALL WORK ARCHIVE' }}
              nextPage={{ id: 'about', label: 'NEXT // ABOUT PLAYER TWO' }}
              onNavigate={(p) => navigateTo(p, true)}
            />
          </motion.main>
        )}

        {activePage === 'about' && (
          <motion.main
            key="page-about"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-1 flex-col"
          >
            <AboutSection />
            <PageFooterNav
              prevPage={{ id: 'work', label: 'PREV // SELECTED WORK' }}
              nextPage={{ id: 'shelf', label: 'NEXT // PROJECT SHELF' }}
              onNavigate={(p) => navigateTo(p, true)}
            />
          </motion.main>
        )}

        {activePage === 'shelf' && (
          <motion.main
            key="page-shelf"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-1 flex-col"
          >
            <ShelfSection />
            <PageFooterNav
              prevPage={{ id: 'about', label: 'PREV // ABOUT' }}
              nextPage={{ id: 'contact', label: 'NEXT // OPEN TRANSMISSION' }}
              onNavigate={(p) => navigateTo(p, true)}
            />
          </motion.main>
        )}

        {activePage === 'contact' && (
          <motion.main
            key="page-contact"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-1 flex-col"
          >
            <ContactSection />
            <PageFooterNav
              prevPage={{ id: 'shelf', label: 'PREV // PROJECT SHELF' }}
              nextPage={{ id: 'home', label: 'RETURN TO ARMOR BAY' }}
              onNavigate={(p) => navigateTo(p, true)}
            />
          </motion.main>
        )}
      </AnimatePresence>

      <MarvelPageTransition transitionId={transitionId} targetPage={activePage} />

      {synthesisOpen && (
        <ElementSynthesisModal
          onClose={() => setSynthesisOpen(false)}
          onEnterAllWork={handleEnterAllWork}
          onSelectProject={handleOpenProjectDetail}
        />
      )}
    </div>
  );
}
