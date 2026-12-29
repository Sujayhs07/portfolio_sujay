import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ComicSmashTransition, type PageId } from './components/ComicSmashTransition';
import { ContactSection } from './components/ContactSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PageFooterNav } from './components/PageFooterNav';
import { ProjectDetailSection } from './components/ProjectDetailSection';
import { ClickSpark } from './components/reactbits/ClickSpark';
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
  const [targetPage, setTargetPage] = useState<PageId>(initialRoute.page);

  const navigateTo = useCallback(
    (nextPage: PageId, withSmash = true, projectId?: string) => {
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

      if (withSmash && !reducedMotion) {
        setTargetPage(nextPage);
        setTransitionId((id) => id + 1);
        window.setTimeout(applyRoute, 230);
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
      navigateTo('project', true, project.id);
    },
    [navigateTo],
  );

  const activeProject =
    portfolioData.projects.find((p) => p.id === activeProjectId) ?? portfolioData.projects[0];

  const pageMotion = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, scale: 0.94, y: 12 },
        animate: { opacity: 1, scale: 1, y: 0 },
        exit: { opacity: 0, scale: 1.02 },
        transition: { type: 'spring' as const, stiffness: 280, damping: 24 },
      };

  return (
    <ClickSpark sparkColor="#facc15" sparkSize={13} sparkRadius={26} sparkCount={9}>
      <div className="flex min-h-[100dvh] flex-col bg-[#0b0e17] text-[#faf6ea]">
        <Navbar
          activePage={activePage === 'project' ? 'work' : activePage}
          onNavigate={(page) => navigateTo(page, true)}
        />

        <AnimatePresence mode="wait">
          {activePage === 'home' && (
            <motion.main
              key="page-home"
              {...pageMotion}
              className="flex flex-1 flex-col"
            >
              <HeroSection
                onExploreProjects={() => navigateTo('work', true)}
                onOpenContact={() => navigateTo('contact', true)}
              />
              <SignalStrip onContinue={() => navigateTo('work', true)} />
            </motion.main>
          )}

          {activePage === 'work' && (
            <motion.main
              key="page-work"
              {...pageMotion}
              className="flex flex-1 flex-col"
            >
              <WorkSection onSelectProject={handleOpenProjectDetail} />
              <PageFooterNav
                prevPage={{ id: 'home', label: 'SMASH TO COVER' }}
                nextPage={{ id: 'about', label: 'NEXT // ORIGIN STORY' }}
                onNavigate={(p) => navigateTo(p, true)}
              />
            </motion.main>
          )}

          {activePage === 'project' && (
            <motion.main
              key={`page-project-${activeProject.id}`}
              {...pageMotion}
              className="flex flex-1 flex-col"
            >
              <ProjectDetailSection
                project={activeProject}
                onBackToWork={() => navigateTo('work', true)}
                onSelectProject={handleOpenProjectDetail}
              />
              <PageFooterNav
                prevPage={{ id: 'work', label: 'ALL WORK ARCHIVE' }}
                nextPage={{ id: 'about', label: 'NEXT // ORIGIN STORY' }}
                onNavigate={(p) => navigateTo(p, true)}
              />
            </motion.main>
          )}

          {activePage === 'about' && (
            <motion.main
              key="page-about"
              {...pageMotion}
              className="flex flex-1 flex-col"
            >
              <AboutSection />
              <PageFooterNav
                prevPage={{ id: 'work', label: 'PREV // WORK ARCHIVE' }}
                nextPage={{ id: 'shelf', label: 'NEXT // PROJECT SHELF' }}
                onNavigate={(p) => navigateTo(p, true)}
              />
            </motion.main>
          )}

          {activePage === 'shelf' && (
            <motion.main
              key="page-shelf"
              {...pageMotion}
              className="flex flex-1 flex-col"
            >
              <ShelfSection />
              <PageFooterNav
                prevPage={{ id: 'about', label: 'PREV // ORIGIN STORY' }}
                nextPage={{ id: 'contact', label: 'NEXT // OPEN TRANSMISSION' }}
                onNavigate={(p) => navigateTo(p, true)}
              />
            </motion.main>
          )}

          {activePage === 'contact' && (
            <motion.main
              key="page-contact"
              {...pageMotion}
              className="flex flex-1 flex-col"
            >
              <ContactSection />
              <PageFooterNav
                prevPage={{ id: 'shelf', label: 'PREV // PROJECT SHELF' }}
                nextPage={{ id: 'home', label: 'RETURN TO ISSUE #01' }}
                onNavigate={(p) => navigateTo(p, true)}
              />
            </motion.main>
          )}
        </AnimatePresence>

        <ComicSmashTransition transitionId={transitionId} targetPage={targetPage} />
      </div>
    </ClickSpark>
  );
}
