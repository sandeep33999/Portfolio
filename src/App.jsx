import { Suspense, useEffect, useMemo, useState } from 'react';
import { flushSync } from 'react-dom';
import { MotionConfig } from 'framer-motion';
import { FiChevronRight } from 'react-icons/fi';
import Sidebar from './components/Sidebar';
import ProjectDetail from './components/ProjectDetail';
import Profile from './components/Profile';
import Categories from './components/Categories';
import Tags from './components/Tags';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { portfolioData } from './data/portfolioData';
import { getEnabledHomeSections } from './data/sections';
import { useTheme } from './hooks/useTheme';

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

function App() {
  const [route, setRoute] = useState(() => parseRouteFromHash());
  const homeSections = useMemo(() => getEnabledHomeSections(), []);
  const { mode: themeMode, setMode: setThemeMode, cycleMode: cycleTheme } = useTheme();

  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    if (parseRouteFromHash().view === 'home') {
      window.scrollTo(0, 0);
    }

    const handleRouteSync = () => {
      setRoute(parseRouteFromHash());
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

  const runTransition = (updateFn, afterFn) => {
    if (document.startViewTransition) {
      const transition = document.startViewTransition(updateFn);
      if (afterFn) transition.finished.finally(afterFn);
    } else {
      updateFn();
      if (afterFn) afterFn();
    }
  };

  const navigateTo = (target) => {
    if (target === 'home') {
      runTransition(
        () => {
          flushSync(() => {
            window.history.pushState(null, '', window.location.pathname + window.location.search);
            setRoute({ view: 'home', projectId: null });
          });
        },
        () => window.scrollTo({ top: 0, behavior: 'smooth' })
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

    runTransition(
      () => {
        flushSync(() => {
          window.location.hash = nextHash;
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
    runTransition(
      () => {
        flushSync(() => {
          window.location.hash = `#/project/${projectId}`;
          setRoute({ view: 'project', projectId });
        });
      },
      () => {
        window.scrollTo(0, 0);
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
      { label: 'Home', target: 'home' },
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
      <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text-main)] font-sans selection:bg-blue-500/20 selection:text-[var(--color-accent)]">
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
        <div className="lg:pl-[264px] min-h-screen flex flex-col">
          <div className="w-full max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 pt-6 lg:pt-8 flex-1 flex flex-col">
            {/* Editorial Breadcrumb Row (matching reference layout) */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center flex-wrap gap-1.5 text-[13px] mb-6 pb-3.5 border-b border-[var(--color-border)]"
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
                        onClick={() => navigateTo(crumb.target)}
                        className="font-medium text-[var(--color-accent)] hover:underline cursor-pointer"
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
                  onBack={() => navigateTo('home')}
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
