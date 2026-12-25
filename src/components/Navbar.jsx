import { useState, useEffect } from 'react';
import { Link, scroller } from 'react-scroll';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiArrowUpRight } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';

const NAV_LINKS = [
  { name: 'Home', to: 'hero' },
  { name: 'Skills', to: 'skills' },
  { name: 'Projects', to: 'projects' },
  { name: 'Contact', to: 'contact' },
];

const BrandMark = () => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
    className="w-8 h-8 rounded-xl shrink-0 shadow-xs"
  >
    <defs>
      <linearGradient id="navBg" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#1E3A8A" />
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
      stroke="#60A5FA"
      strokeWidth="2.2"
      strokeOpacity="0.65"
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

const Navbar = ({ isDetailPage = false, onNavigateHome }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState('hero');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      if (!isDetailPage && window.scrollY < 100) {
        setActiveNav('hero');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isDetailPage]);

  const handleLinkClick = (sectionId) => {
    setActiveNav(sectionId);
    setIsOpen(false);
    if (isDetailPage && onNavigateHome) {
      onNavigateHome(sectionId);
      setTimeout(() => {
        scroller.scrollTo(sectionId, { smooth: true, duration: 500, offset: -85 });
      }, 60);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-[#1d4ed8] origin-left z-50"
        style={{ scaleX }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-3.5">
        <div
          className={`pointer-events-auto flex items-center justify-between transition-all duration-300 rounded-2xl px-3.5 sm:px-4.5 py-2.5 ${scrolled || isDetailPage
            ? 'glass-nav'
            : 'bg-white/75 backdrop-blur-md border border-black/10 shadow-xs'
            }`}
        >
          <button
            type="button"
            onClick={() => handleLinkClick('hero')}
            className="cursor-pointer group flex items-center gap-2.5 text-sm font-bold tracking-tight text-[#18181b]"
          >
            <BrandMark />
            <span className="tracking-tight text-[#18181b] group-hover:text-[#1d4ed8] transition-colors">
              Sandeep Gond
            </span>
          </button>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = !isDetailPage && activeNav === link.to;
              if (isDetailPage) {
                return (
                  <button
                    key={link.to}
                    type="button"
                    onClick={() => handleLinkClick(link.to)}
                    className={`cursor-pointer px-4 py-1.5 rounded-xl text-sm font-medium transition-colors ${link.to === 'projects'
                      ? 'bg-[#18181b] text-white'
                      : 'text-[#3f3f46] hover:text-[#18181b] hover:bg-[#eef7df]'
                      }`}
                  >
                    {link.name}
                  </button>
                );
              }
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  smooth={true}
                  duration={500}
                  spy={true}
                  offset={-85}
                  onSetActive={() => setActiveNav(link.to)}
                  onClick={() => setActiveNav(link.to)}
                  className={`relative isolate cursor-pointer px-4 py-1.5 rounded-xl text-sm font-medium transition-colors ${isActive ? 'text-white' : 'text-[#3f3f46] hover:text-[#18181b]'
                    }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#18181b] z-0"
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={portfolioData.personal.resumeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold bg-[#18181b] text-white hover:bg-[#1d4ed8] transition-colors shadow-xs"
            >
              <span>Resume</span>
              <FiArrowUpRight size={14} />
            </a>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
              className="md:hidden p-2 rounded-xl bg-[#eef7df] border border-black/10 text-[#18181b] hover:bg-[#dcefc4] transition-colors cursor-pointer"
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
              {NAV_LINKS.map((link) => (
                <button
                  key={link.to}
                  type="button"
                  onClick={() => {
                    handleLinkClick(link.to);
                    if (!isDetailPage) {
                      scroller.scrollTo(link.to, { smooth: true, duration: 500, offset: -80 });
                    }
                  }}
                  className={`cursor-pointer w-full text-left block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${!isDetailPage && activeNav === link.to
                    ? 'bg-[#18181b] text-white'
                    : 'text-[#3f3f46] hover:text-[#18181b] hover:bg-[#eef7df]'
                    }`}
                >
                  {link.name}
                </button>
              ))}
              <a
                href={portfolioData.personal.resumeLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold bg-[#18181b] text-white mt-2"
              >
                <span>Download Resume</span>
                <FiArrowUpRight size={15} />
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navbar;
