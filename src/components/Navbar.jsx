import { useState, useEffect } from 'react';
import { Link, scroller } from 'react-scroll';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiUser } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import { getNavSections } from '../data/sections';

const BrandMark = () => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
    className="w-8 h-8 rounded-xl shrink-0 ring-1 ring-white/15"
  >
    <defs>
      <linearGradient id="navBg" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#2563EB" />
        <stop offset="100%" stopColor="#0F172A" />
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#navBg)" />
    <ellipse
      cx="32"
      cy="32"
      rx="20"
      ry="10"
      transform="rotate(-28 32 32)"
      stroke="#67E8F9"
      strokeWidth="2.2"
      strokeOpacity="0.72"
    />
    <circle cx="48" cy="21" r="3" fill="#34D399" />
    <path
      d="M38.5 22.8C36.8 21.1 34.4 20.2 31.6 20.2C26.7 20.2 23.5 22.8 23.5 26.6C23.5 30.6 27.1 32.1 32.3 33.2C36.5 34.1 38.7 35.2 38.7 38C38.7 40.9 35.9 42.9 31.6 42.9C28.4 42.9 25.5 41.7 23.6 39.6"
      stroke="#F8FAFC"
      strokeWidth="4.5"
      strokeLinecap="round"
    />
  </svg>
);

const Navbar = ({ activeView = 'home', onNavigateHome, onNavigateProfile }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState('hero');

  const navSections = getNavSections();
  const isHome = activeView === 'home';
  const isProfile = activeView === 'profile';
  const isDetail = activeView === 'project';

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      if (isHome && window.scrollY < 100) {
        setActiveNav('hero');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  const handleLinkClick = (sectionId) => {
    setActiveNav(sectionId);
    setIsOpen(false);
    if (!isHome && onNavigateHome) {
      onNavigateHome(sectionId);
      setTimeout(() => {
        scroller.scrollTo(sectionId, { smooth: true, duration: 500, offset: -85 });
      }, 60);
    }
  };

  const handleProfileClick = () => {
    setIsOpen(false);
    if (onNavigateProfile) {
      onNavigateProfile();
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400 origin-left z-50"
        style={{ scaleX }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-3.5">
        <div
          className={`pointer-events-auto flex items-center justify-between transition-all duration-300 rounded-2xl px-3.5 sm:px-4.5 py-2.5 ${
            scrolled || !isHome
              ? 'glass-nav'
              : 'bg-[#101016]/65 backdrop-blur-md border border-white/10 shadow-lg shadow-black/40'
          }`}
        >
          <button
            type="button"
            onClick={() => handleLinkClick('hero')}
            className="cursor-pointer group flex items-center gap-2.5 text-sm font-bold tracking-tight text-zinc-100"
          >
            <BrandMark />
            <span className="tracking-tight text-zinc-100 group-hover:text-blue-400 transition-colors">
              {portfolioData.personal.shortName} Gond
            </span>
          </button>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
            {navSections.map((section) => {
              const isActive = isHome && activeNav === section.id;
              const isDetailHighlighted = isDetail && section.id === 'projects';

              if (!isHome) {
                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => handleLinkClick(section.id)}
                    className={`cursor-pointer px-4 py-1.5 rounded-xl text-sm font-medium transition-colors ${
                      isDetailHighlighted
                        ? 'bg-white/12 text-white border border-white/10'
                        : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.06]'
                    }`}
                  >
                    {section.label}
                  </button>
                );
              }

              return (
                <Link
                  key={section.id}
                  to={section.id}
                  smooth={true}
                  duration={500}
                  spy={true}
                  offset={-85}
                  onSetActive={() => setActiveNav(section.id)}
                  onClick={() => setActiveNav(section.id)}
                  className={`relative isolate cursor-pointer px-4 py-1.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-white/12 border border-white/12 z-0"
                    />
                  )}
                  <span className="relative z-10">{section.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleProfileClick}
              aria-current={isProfile ? 'page' : undefined}
              className={`hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer border ${
                isProfile
                  ? 'bg-blue-500 text-white border-blue-400/50 shadow-md shadow-blue-500/25'
                  : 'bg-zinc-100 text-zinc-950 border-white/20 hover:bg-blue-500 hover:text-white hover:border-blue-400/50'
              }`}
            >
              <FiUser size={15} />
              <span>Profile</span>
            </button>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
              className="md:hidden p-2 rounded-xl bg-white/[0.06] border border-white/10 text-zinc-100 hover:bg-white/12 transition-colors cursor-pointer"
            >
              {isOpen ? <FiX size={18} /> : <FiMenu size={18} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="pointer-events-auto md:hidden mt-2 glass-nav rounded-2xl p-3 space-y-1"
            >
              {navSections.map((section) => (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => {
                    handleLinkClick(section.id);
                    if (isHome) {
                      scroller.scrollTo(section.id, { smooth: true, duration: 500, offset: -80 });
                    }
                  }}
                  className={`cursor-pointer w-full text-left block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isHome && activeNav === section.id
                      ? 'bg-white/12 text-white'
                      : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.06]'
                  }`}
                >
                  {section.label}
                </button>
              ))}
              <button
                type="button"
                onClick={handleProfileClick}
                className={`cursor-pointer w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold mt-2 transition-colors ${
                  isProfile
                    ? 'bg-blue-500 text-white'
                    : 'bg-zinc-100 text-zinc-950 hover:bg-blue-500 hover:text-white'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <FiUser size={15} />
                  <span>Profile &amp; Timeline</span>
                </span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navbar;
