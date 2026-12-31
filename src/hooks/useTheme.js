import { useEffect, useState } from 'react';

// Only explicit user overrides ('light' | 'dark') are persisted.
// Absent key always follows the device `prefers-color-scheme` setting.
const STORAGE_KEY = 'portfolio-theme-override';
const LEGACY_STORAGE_KEY = 'theme-mode';

const readSavedMode = () => {
  if (typeof window === 'undefined') return 'system';
  try {
    // Clear legacy auto-persisted value so returning browsers follow device theme by default
    if (localStorage.getItem(LEGACY_STORAGE_KEY) !== null) {
      localStorage.removeItem(LEGACY_STORAGE_KEY);
    }
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage errors
  }
  return 'system';
};

const getSystemPrefersDark = () => {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
};

/**
 * Manages device-default theme mode (`system` | `light` | `dark`).
 * Always defaults to the device preference (`system`), storing only explicit overrides.
 */
export function useTheme() {
  const [mode, setMode] = useState(readSavedMode);
  const [systemDark, setSystemDark] = useState(getSystemPrefersDark);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e) => setSystemDark(e.matches);
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY) {
        setMode(e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : 'system');
      }
    };
    mq.addEventListener('change', onChange);
    window.addEventListener('storage', onStorage);
    return () => {
      mq.removeEventListener('change', onChange);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const isDark = mode === 'dark' || (mode === 'system' && systemDark);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.content = mode === 'system' ? 'light dark' : mode;
    try {
      if (mode === 'light' || mode === 'dark') {
        localStorage.setItem(STORAGE_KEY, mode);
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, [mode, isDark]);

  const cycleMode = () => {
    setMode((prev) => (prev === 'system' ? 'light' : prev === 'light' ? 'dark' : 'system'));
  };

  return { mode, setMode, isDark, cycleMode };
}
