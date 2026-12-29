import { lazy } from 'react';
import Contact from '../components/Contact';

/**
 * Central, extensible section registry for the home page.
 * Home starts directly at Technical Stack (Hero portrait is kept in the Sidebar & Profile).
 * To add a new home section in the future, create its component and append an entry here.
 */
export const HOME_SECTIONS = [
  {
    id: 'projects',
    label: 'Projects',
    navVisible: true,
    order: 1,
    enabled: true,
    Component: lazy(() => import('../components/Projects')),
  },
  {
    id: 'skills',
    label: 'Technical Stack',
    navVisible: true,
    order: 2,
    enabled: true,
    Component: lazy(() => import('../components/Skills')),
  },
  {
    id: 'contact',
    label: 'Contact',
    navVisible: true,
    order: 3,
    enabled: true,
    Component: Contact,
  },
];

/**
 * Top-level sidebar navigation items — matching the clean editorial sidebar pattern.
 */
export const SIDEBAR_NAV_ITEMS = [
  { id: 'home', label: 'HOME', icon: 'home' },
  { id: 'categories', label: 'CATEGORIES', icon: 'categories' },
  { id: 'tags', label: 'TAGS', icon: 'tags' },
  { id: 'profile', label: 'PROFILE', icon: 'profile' },
  { id: 'contact', label: 'CONTACT', icon: 'contact' },
];

export const getEnabledHomeSections = () =>
  HOME_SECTIONS.filter((section) => section.enabled).sort((a, b) => a.order - b.order);

export const getNavSections = () => getEnabledHomeSections().filter((section) => section.navVisible);
