import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { MotionConfig } from 'framer-motion';
import { scroller } from 'react-scroll';
import InteractiveBackdrop from './components/InteractiveBackdrop';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ProjectDetail from './components/ProjectDetail';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { portfolioData } from './data/portfolioData';

const parseProjectIdFromHash = () => {
  const hash = window.location.hash;
  if (hash.startsWith('#/project/')) {
    return hash.replace('#/project/', '').trim();
  }
  return null;
};

function App() {
  const [selectedProjectId, setSelectedProjectId] = useState(() => parseProjectIdFromHash());

  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    if (!parseProjectIdFromHash()) {
      window.scrollTo(0, 0);
    }

    const handleRouteSync = () => {
      setSelectedProjectId(parseProjectIdFromHash());
      window.scrollTo(0, 0);
    };

    window.addEventListener('hashchange', handleRouteSync);
    window.addEventListener('popstate', handleRouteSync);
    return () => {
      window.removeEventListener('hashchange', handleRouteSync);
      window.removeEventListener('popstate', handleRouteSync);
    };
  }, []);

  const selectedProject = selectedProjectId
    ? portfolioData.projects.find((p) => p.id === selectedProjectId) || null
    : null;

  const openProjectPage = (projectId) => {
    const update = () => {
      flushSync(() => {
        window.location.hash = `#/project/${projectId}`;
        setSelectedProjectId(projectId);
      });
    };

    if (document.startViewTransition) {
      const transition = document.startViewTransition(update);
      transition.finished.finally(() => {
        window.scrollTo(0, 0);
        document.getElementById('detail-heading')?.focus();
      });
    } else {
      update();
      window.scrollTo(0, 0);
      document.getElementById('detail-heading')?.focus();
    }
  };

  const navigateHome = (targetSection = 'projects') => {
    const update = () => {
      flushSync(() => {
        window.history.pushState(null, '', window.location.pathname + window.location.search);
        setSelectedProjectId(null);
      });
    };

    const afterNav = () => {
      if (targetSection === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setTimeout(() => {
          scroller.scrollTo(targetSection, { smooth: true, duration: 400, offset: -80 });
          if (targetSection === 'projects') {
            document.getElementById('projects-heading')?.focus();
          }
        }, 40);
      }
    };

    if (document.startViewTransition) {
      const transition = document.startViewTransition(update);
      transition.finished.finally(afterNav);
    } else {
      update();
      afterNav();
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-[var(--color-bg)] min-h-screen text-[var(--color-text-main)] font-sans selection:bg-blue-100 selection:text-blue-900 relative">
        <InteractiveBackdrop />
        <Navbar isDetailPage={Boolean(selectedProject)} onNavigateHome={navigateHome} />

        {selectedProject ? (
          <main className="relative z-10 min-h-[82vh] w-full min-w-0 overflow-x-clip">
            <ProjectDetail
              project={selectedProject}
              onBack={() => navigateHome('projects')}
              onSelectProject={openProjectPage}
            />
          </main>
        ) : (
          <main className="flex flex-col relative z-10 w-full min-w-0 overflow-x-clip">
            <Hero />
            <Skills />
            <Projects onSelectProject={openProjectPage} />
            <Contact />
          </main>
        )}

        <Footer isDetailPage={Boolean(selectedProject)} onNavigateHome={navigateHome} />
      </div>
    </MotionConfig>
  );
}

export default App;
