import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiHome,
  FiMenu,
  FiTag,
  FiUser,
  FiMail,
  FiGithub,
  FiLinkedin,
  FiMonitor,
  FiSun,
  FiMoon,
  FiMoreVertical,
  FiX,
} from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import { SIDEBAR_NAV_ITEMS } from '../data/sections';

const NAV_ICON_MAP = {
  home: FiHome,
  categories: FiMenu,
  tags: FiTag,
  profile: FiUser,
  contact: FiMail,
};

const THEME_META = {
  system: { label: 'System theme (click for Light)', short: 'Auto', Icon: FiMonitor },
  light: { label: 'Light theme (click for Dark)', short: 'Light', Icon: FiSun },
  dark: { label: 'Dark theme (click for System)', short: 'Dark', Icon: FiMoon },
};

const SidebarContent = ({
  activeView,
  onNavigate,
  themeMode,
  onCycleTheme,
  onSetTheme,
  showThemePills = false,
  compact = false,
}) => {
  const { shortName, name, profilePic, github, linkedin, email } = portfolioData.personal;
  const themeInfo = THEME_META[themeMode] || THEME_META.system;
  const ThemeIcon = themeInfo.Icon;

  const isNavActive = (itemId) => {
    if (itemId === 'home') return activeView === 'home';
    if (itemId === 'categories') return activeView === 'categories';
    if (itemId === 'tags') return activeView === 'tags';
    if (itemId === 'profile') return activeView === 'profile';
    if (itemId === 'contact') return activeView === 'contact';
    return false;
  };

  return (
    <div className="flex flex-col justify-between h-full px-6 py-8 select-none">
      {/* Top: Identity + Navigation */}
      <div className="space-y-8">
        {/* Profile Avatar & Name */}
        <button
          type="button"
          onClick={() => onNavigate('profile')}
          className="group text-left block w-full cursor-pointer focus:outline-none"
        >
          <div
            className={`${
              compact ? 'w-20 h-20' : 'w-[108px] h-[108px]'
            } rounded-full overflow-hidden border-2 border-[var(--color-border-strong)] bg-[var(--color-surface-alt)] shadow-sm transition-transform duration-300 group-hover:scale-[1.03] mb-4`}
          >
            <img
              src={profilePic}
              alt={name}
              className="w-full h-full object-cover"
            />
          </div>

          <h2 className="text-[22px] font-bold tracking-tight text-[var(--color-text-main)] group-hover:text-[var(--color-accent)] transition-colors leading-tight">
            {shortName} Gond
          </h2>
          <p className="text-[13px] italic text-[var(--color-text-muted)] mt-1 leading-snug">
            {portfolioData.personal.sidebarTagline}
          </p>
        </button>

        {/* Vertical Uppercase Navigation */}
        <nav aria-label="Primary navigation" className="space-y-1.5">
          {SIDEBAR_NAV_ITEMS.map((item) => {
            const Icon = NAV_ICON_MAP[item.icon] || FiHome;
            const active = isNavActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`relative w-full flex items-center gap-4 px-3.5 py-2.5 rounded-xl text-[13px] font-semibold tracking-[0.06em] transition-colors cursor-pointer ${
                  active
                    ? 'text-[var(--color-nav-active-text)] bg-[var(--color-nav-active-bg)]'
                    : 'text-[var(--color-nav-text)] hover:text-[var(--color-text-main)] hover:bg-[var(--color-surface-hover)]/70'
                }`}
              >
                <Icon
                  size={16}
                  className={
                    active ? 'text-[var(--color-nav-active-text)]' : 'text-[var(--color-text-dim)]'
                  }
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Optional Explicit Theme Pills (used in mobile drawer) */}
        {showThemePills && onSetTheme && (
          <div className="pt-4 border-t border-[var(--color-border)] space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-dim)]">
              Appearance
            </p>
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[var(--color-surface-alt)] border border-[var(--color-border)]">
              {(['system', 'light', 'dark']).map((option) => {
                const OptIcon = THEME_META[option].Icon;
                const selected = themeMode === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => onSetTheme(option)}
                    className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                      selected
                        ? 'bg-[var(--color-surface)] text-[var(--color-text-main)] shadow-xs border border-[var(--color-border)]'
                        : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-main)]'
                    }`}
                  >
                    <OptIcon size={13} />
                    <span>{THEME_META[option].short}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Bottom: Theme Toggle • Social Icons */}
      <div className="pt-6 flex items-center gap-2 flex-wrap">
        <button
          type="button"
          onClick={onCycleTheme}
          title={themeInfo.label}
          aria-label={themeInfo.label}
          className="w-8 h-8 rounded-full inline-flex items-center justify-center bg-[var(--color-surface-alt)] hover:bg-[var(--color-surface-hover)] text-[var(--color-text-muted)] hover:text-[var(--color-text-main)] border border-[var(--color-border)] transition-colors cursor-pointer"
        >
          <ThemeIcon size={14} />
        </button>

        <span aria-hidden="true" className="text-[var(--color-text-dim)] text-xs mx-0.5">
          •
        </span>

        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          title="GitHub"
          className="w-8 h-8 rounded-full inline-flex items-center justify-center bg-[var(--color-surface-alt)] hover:bg-[var(--color-surface-hover)] text-[var(--color-text-muted)] hover:text-[var(--color-text-main)] border border-[var(--color-border)] transition-colors"
        >
          <FiGithub size={14} />
        </a>

        <a
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
          className="w-8 h-8 rounded-full inline-flex items-center justify-center bg-[var(--color-surface-alt)] hover:bg-[var(--color-surface-hover)] text-[var(--color-text-muted)] hover:text-[var(--color-text-main)] border border-[var(--color-border)] transition-colors"
        >
          <FiLinkedin size={14} />
        </a>

        <a
          href={`mailto:${email}`}
          aria-label="Email"
          title="Email"
          className="w-8 h-8 rounded-full inline-flex items-center justify-center bg-[var(--color-surface-alt)] hover:bg-[var(--color-surface-hover)] text-[var(--color-text-muted)] hover:text-[var(--color-text-main)] border border-[var(--color-border)] transition-colors"
        >
          <FiMail size={14} />
        </a>
      </div>
    </div>
  );
};

const Sidebar = ({
  activeView,
  onNavigate,
  themeMode,
  onCycleTheme,
  onSetTheme,
  pageTitle = 'Home',
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const handleNav = (target) => {
    setDrawerOpen(false);
    onNavigate(target);
  };

  return (
    <>
      {/* Desktop Fixed Left Sidebar */}
      <aside className="hidden lg:block fixed top-0 left-0 bottom-0 w-[264px] sidebar-surface border-r z-40 overflow-y-auto">
        <SidebarContent
          activeView={activeView}
          onNavigate={handleNav}
          themeMode={themeMode}
          onCycleTheme={onCycleTheme}
          onSetTheme={onSetTheme}
        />
      </aside>

      {/* Mobile Slim Top Header with Three-Dots Menu on Top-Right */}
      <header className="lg:hidden sticky top-0 z-40 h-14 px-4 flex items-center justify-between bg-[var(--color-bg)]/92 backdrop-blur-md border-b border-[var(--color-border)]">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-2 min-w-0 cursor-pointer text-left"
        >
          <span className="text-[15px] font-bold tracking-tight text-[var(--color-text-main)] truncate">
            {portfolioData.personal.shortName} Gond
          </span>
          {pageTitle && pageTitle !== 'Home' && (
            <>
              <span className="text-[var(--color-text-dim)] text-xs">/</span>
              <span className="text-xs font-medium text-[var(--color-text-muted)] truncate">
                {pageTitle}
              </span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open menu"
          aria-expanded={drawerOpen}
          className="p-2 -mr-1.5 rounded-lg text-[var(--color-text-main)] hover:bg-[var(--color-surface-alt)] transition-colors cursor-pointer"
        >
          <FiMoreVertical size={20} />
        </button>
      </header>

      {/* Mobile Slide-Over Menu Drawer (triggered by top-right three dots) */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setDrawerOpen(false)}
              className="lg:hidden fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px]"
              aria-hidden="true"
            />

            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="lg:hidden fixed top-0 right-0 bottom-0 z-50 w-[min(84vw,300px)] sidebar-surface border-l shadow-2xl overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
                className="absolute top-4 right-4 p-2 rounded-lg text-[var(--color-text-muted)] hover:text-[var(--color-text-main)] hover:bg-[var(--color-surface-hover)] transition-colors cursor-pointer"
              >
                <FiX size={19} />
              </button>

              <SidebarContent
                activeView={activeView}
                onNavigate={handleNav}
                themeMode={themeMode}
                onCycleTheme={onCycleTheme}
                onSetTheme={onSetTheme}
                showThemePills={true}
                compact={true}
              />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;
