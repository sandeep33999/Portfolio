import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { MotionConfig } from 'framer-motion';
import { FiChevronRight } from 'react-icons/fi';
import Sidebar from './components/Sidebar';
import ThemeAtmosphere from './components/ThemeAtmosphere';
import ProjectDetail from './components/ProjectDetail';
import Profile from './components/Profile';
import Categories from './components/Categories';
import Tags from './components/Tags';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { portfolioData } from './data/portfolioData';
import { getEnabledHomeSections } from './data/sections';
import { useTheme } from './hooks/useTheme';

const SCROLL_STORAGE_KEY = 'portfolio_home_scroll_y';

const parseRouteFromHash = () => {
  const hash = window.location.hash || '';
  if (hash.startsWith('#/project/')) {
    return { view: 'project', projectId: hash.replace('#/project/', '').trim() };
  }
  if (hash === '#/profile' || hash.startsWith('#/profile/')) {
    return { view: 'profile', projectId: null };
  }
  if (hash === '#/categories' || hash.startsWith('#/categories/')) {
    return { view: 'categories', projectId: null };
  }
  if (hash === '#/tags' || hash.startsWith('#/tags/')) {
    return { view: 'tags', projectId: null };
  }
  if (hash === '#/contact' || hash.startsWith('#/contact/')) {
    return { view: 'contact', projectId: null };
  }
  return { view: 'home', projectId: null };
};

const readStoredScroll = () => {
  try {
    const raw = sessionStorage.getItem(SCROLL_STORAGE_KEY);
    const val = raw ? Number(raw) : 0;
    return Number.isFinite(val) && val >= 0 ? val : 0;
  } catch {
    return 0;
  }
};

const saveStoredScroll = (y) => {
  try {
    sessionStorage.setItem(SCROLL_STORAGE_KEY, String(Math.max(0, Math.round(y))));
  } catch {
    // ignore storage errors
  }
};

function App() {
  const [route, setRoute] = useState(() => parseRouteFromHash());
  const homeSections = useMemo(() => getEnabledHomeSections(), []);
  const { mode: themeMode, setMode: setThemeMode, cycleMode: cycleTheme } = useTheme();

  // Preserve exact scroll position when opening a project card and returning back
  const homeScrollYRef = useRef(readStoredScroll());
  const restoreHomeScrollRef = useRef(false);
  const currentViewRef = useRef(parseRouteFromHash().view);

  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    if (parseRouteFromHash().view === 'home') {
      window.scrollTo(0, 0);
    }

    const handleRouteSync = () => {
      const next = parseRouteFromHash();
      const prevView = currentViewRef.current;
      currentViewRef.current = next.view;

      if (next.view === 'home' && prevView === 'project') {
        // Browser Back from project detail: restore exact saved scroll position
        restoreHomeScrollRef.current = true;
        setRoute(next);
        return;
      }

      restoreHomeScrollRef.current = false;
      setRoute(next);
      window.scrollTo(0, 0);
    };

    window.addEventListener('hashchange', handleRouteSync);
    window.addEventListener('popstate', handleRouteSync);
    return () => {
      window.removeEventListener('hashchange', handleRouteSync);
      window.removeEventListener('popstate', handleRouteSync);
    };
  }, []);

  const selectedProject =
    route.view === 'project' && route.projectId
      ? portfolioData.projects.find((p) => p.id === route.projectId) || null
      : null;

  const activeView = selectedProject
    ? 'project'
    : ['profile', 'categories', 'tags', 'contact'].includes(route.view)
      ? route.view
      : 'home';

  useEffect(() => {
    currentViewRef.current = activeView;
  }, [activeView]);

  // Restore saved home scroll position after React commits the Home archive
  useEffect(() => {
    if (activeView !== 'home' || !restoreHomeScrollRef.current) return undefined;
    const targetY = homeScrollYRef.current || readStoredScroll();
    restoreHomeScrollRef.current = false;

    let raf1 = null;
    let raf2 = null;
    const apply = () => {
      window.scrollTo({ top: targetY, behavior: 'instant' });
    };

    raf1 = requestAnimationFrame(() => {
      apply();
      raf2 = requestAnimationFrame(apply);
    });
    const timer = setTimeout(apply, 90);

    return () => {
      if (raf1) cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
      clearTimeout(timer);
    };
  }, [activeView]);

  const runTransition = (updateFn, afterFn) => {
    if (document.startViewTransition) {
      const transition = document.startViewTransition(updateFn);
      if (afterFn) transition.finished.finally(afterFn);
    } else {
      updateFn();
      if (afterFn) afterFn();
    }
  };

  const navigateTo = (target, options = {}) => {
    if (target === 'home') {
      const shouldRestore = Boolean(options.restoreScroll);
      if (shouldRestore) {
        restoreHomeScrollRef.current = true;
      } else {
        restoreHomeScrollRef.current = false;
      }

      runTransition(
        () => {
          flushSync(() => {
            window.history.pushState(null, '', window.location.pathname + window.location.search);
            currentViewRef.current = 'home';
            setRoute({ view: 'home', projectId: null });
          });
        },
        shouldRestore
          ? () => {
              const targetY = homeScrollYRef.current || readStoredScroll();
              window.scrollTo({ top: targetY, behavior: 'instant' });
            }
          : () => window.scrollTo({ top: 0, behavior: 'smooth' })
      );
      return;
    }

    const hashMap = {
      categories: '#/categories',
      tags: '#/tags',
      profile: '#/profile',
      contact: '#/contact',
    };

    const nextHash = hashMap[target];
    if (!nextHash) return;

    restoreHomeScrollRef.current = false;
    runTransition(
      () => {
        flushSync(() => {
          window.location.hash = nextHash;
          currentViewRef.current = target;
          setRoute({ view: target, projectId: null });
        });
      },
      () => {
        window.scrollTo(0, 0);
        const focusId = `${target}-heading`;
        document.getElementById(focusId)?.focus();
      }
    );
  };

  const openProjectPage = (projectId) => {
    // Capture scroll offset while leaving the home page
    if (currentViewRef.current === 'home') {
      const currentY = window.scrollY;
      homeScrollYRef.current = currentY;
      saveStoredScroll(currentY);
    }

    restoreHomeScrollRef.current = false;
    runTransition(
      () => {
        flushSync(() => {
          window.location.hash = `#/project/${projectId}`;
          currentViewRef.current = 'project';
          setRoute({ view: 'project', projectId });
        });
      },
      () => {
        window.scrollTo({ top: 0, behavior: 'instant' });
        document.getElementById('detail-heading')?.focus();
      }
    );
  };

  const breadcrumbMap = {
    home: [{ label: 'Home' }],
    categories: [{ label: 'Home', target: 'home' }, { label: 'Categories' }],
    tags: [{ label: 'Home', target: 'home' }, { label: 'Tags' }],
    profile: [{ label: 'Home', target: 'home' }, { label: 'Profile' }],
    contact: [{ label: 'Home', target: 'home' }, { label: 'Contact' }],
    project: [
      { label: 'Home', target: 'home', restore: true },
      { label: 'Categories', target: 'categories' },
      {
        label:
          selectedProject && selectedProject.title.length > 42
            ? `${selectedProject.title.slice(0, 42)}…`
            : selectedProject?.title || 'Project',
      },
    ],
  };

  const breadcrumbs = breadcrumbMap[activeView] || breadcrumbMap.home;
  const mobilePageTitle =
    activeView === 'home'
      ? 'Home'
      : activeView === 'project'
        ? 'Project'
        : breadcrumbs[breadcrumbs.length - 1]?.label || 'Home';

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[var(--color-bg)] text-[var(--color-text-main)] font-sans selection:bg-sky-500/25 selection:text-[var(--color-text-main)]">
        {/* Atmospheric depth layer + scroll progress rail */}
        <ThemeAtmosphere />

        {/* Desktop Fixed Left Sidebar + Mobile Top Bar with Three-Dots Drawer */}
        <Sidebar
          activeView={activeView}
          onNavigate={navigateTo}
          themeMode={themeMode}
          onCycleTheme={cycleTheme}
          onSetTheme={setThemeMode}
          pageTitle={mobilePageTitle}
        />

        {/* Main Content Column */}
        <div className="relative z-10 lg:pl-[264px] min-h-screen flex flex-col">
          <div className="w-full max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-10 pt-6 lg:pt-9 flex-1 flex flex-col">
            {/* Editorial Breadcrumb Row */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center flex-wrap gap-1.5 text-[0.9rem] mb-6 pb-3.5 border-b border-[var(--color-border)]"
            >
              {breadcrumbs.map((crumb, idx) => {
                const isLast = idx === breadcrumbs.length - 1;
                return (
                  <span key={`${crumb.label}-${idx}`} className="inline-flex items-center gap-1.5 min-w-0">
                    {idx > 0 && (
                      <FiChevronRight size={13} className="text-[var(--color-text-dim)] shrink-0" />
                    )}
                    {crumb.target && !isLast ? (
                      <button
                        type="button"
                        onClick={() => navigateTo(crumb.target, { restoreScroll: Boolean(crumb.restore) })}
                        className="font-medium text-[var(--color-text-main)] dark:text-[var(--accent-sky)] hover:underline cursor-pointer"
                      >
                        {crumb.label}
                      </button>
                    ) : (
                      <span
                        className={`truncate ${
                          isLast
                            ? 'text-[var(--color-text-muted)] font-medium'
                            : 'text-[var(--color-text-main)]'
                        }`}
                      >
                        {crumb.label}
                      </span>
                    )}
                  </span>
                );
              })}
            </nav>

            {/* Active Route View */}
            <main className="flex-1 w-full min-w-0">
              {activeView === 'project' && selectedProject ? (
                <ProjectDetail
                  project={selectedProject}
                  onBack={() => navigateTo('home', { restoreScroll: true })}
                  onSelectProject={openProjectPage}
                />
              ) : activeView === 'profile' ? (
                <Profile onSelectProject={openProjectPage} />
              ) : activeView === 'categories' ? (
                <Categories onSelectProject={openProjectPage} />
              ) : activeView === 'tags' ? (
                <Tags onSelectProject={openProjectPage} />
              ) : activeView === 'contact' ? (
                <Contact standalone={true} />
              ) : (
                <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
                  {homeSections.map((section) => {
                    const SectionComponent = section.Component;
                    return (
                      <SectionComponent
                        key={section.id}
                        onSelectProject={openProjectPage}
                        onNavigate={navigateTo}
                      />
                    );
                  })}
                </Suspense>
              )}
            </main>

            <Footer />
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
