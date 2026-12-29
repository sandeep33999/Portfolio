/**
 * Utilities for parsing dates, building a unified chronological timeline
 * combining projects and activities, and computing graph coordinates.
 */

const MONTH_INDEX = {
  jan: 0,
  feb: 1,
  mar: 2,
  apr: 3,
  may: 4,
  jun: 5,
  jul: 6,
  aug: 7,
  sep: 8,
  oct: 9,
  nov: 10,
  dec: 11,
};

/**
 * Converts a YYYY-MM string (or "Present" / YYYY) to a decimal year value for plotting.
 * e.g., "2025-01" -> 2025.04, "2025-05" -> 2025.37
 */
export function toDecimalYear(value, fallbackEndYear = null) {
  if (!value) return null;
  const normalized = String(value).trim().toLowerCase();

  if (normalized === 'present' || normalized === 'ongoing') {
    if (fallbackEndYear !== null) return fallbackEndYear;
    const now = new Date();
    return now.getFullYear() + (now.getMonth() + 0.5) / 12;
  }

  const ymdMatch = normalized.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (ymdMatch) {
    const year = Number(ymdMatch[1]);
    const month = Math.min(12, Math.max(1, Number(ymdMatch[2]))) - 1;
    const day = Math.min(31, Math.max(1, Number(ymdMatch[3]))) - 1;
    return year + (month + day / 31) / 12;
  }

  const ymMatch = normalized.match(/^(\d{4})-(\d{1,2})$/);
  if (ymMatch) {
    const year = Number(ymMatch[1]);
    const month = Math.min(12, Math.max(1, Number(ymMatch[2]))) - 1;
    return year + (month + 0.5) / 12;
  }

  const yMatch = normalized.match(/^(\d{4})$/);
  if (yMatch) {
    return Number(yMatch[1]) + 0.5;
  }

  const monthYearMatch = normalized.match(/^([a-z]{3})[a-z]*\s+(\d{4})$/);
  if (monthYearMatch && monthYearMatch[1] in MONTH_INDEX) {
    return Number(monthYearMatch[2]) + (MONTH_INDEX[monthYearMatch[1]] + 0.5) / 12;
  }

  return null;
}

export function extractYear(value) {
  if (!value) return null;
  const match = String(value).match(/(\d{4})/);
  return match ? Number(match[1]) : null;
}

/**
 * Merges projects and activities into a single normalized timeline array,
 * sorted newest-first (by end/start date).
 */
export function buildTimelineItems(projects = [], activities = []) {
  const projectEntries = projects.map((project) => {
    const startVal = toDecimalYear(project.startDate || project.date);
    const endVal = toDecimalYear(project.endDate || project.startDate || project.date);
    const safeStart = startVal ?? new Date().getFullYear();
    const safeEnd = endVal !== null && endVal >= safeStart ? endVal : safeStart;

    return {
      id: `project-${project.id}`,
      projectId: project.id,
      entryType: 'project',
      category: project.category || 'software',
      title: project.title,
      subtitle: project.badge || project.metric || 'Project',
      description: project.description,
      dateLabel: project.date || String(Math.floor(safeStart)),
      startDate: project.startDate || project.date,
      endDate: project.endDate || null,
      startDecimal: safeStart,
      endDecimal: safeEnd,
      year: Math.floor(safeStart),
      isSpan: safeEnd - safeStart > 0.08,
      isOngoing: String(project.endDate || '').toLowerCase() === 'present',
      tags: (project.tech || []).slice(0, 4),
      metric: project.metric || null,
    };
  });

  const activityEntries = activities.map((activity) => {
    const startVal = toDecimalYear(activity.startDate || activity.date);
    const endVal = toDecimalYear(activity.endDate || activity.startDate || activity.date);
    const safeStart = startVal ?? new Date().getFullYear();
    const safeEnd = endVal !== null && endVal >= safeStart ? endVal : safeStart;

    return {
      id: `activity-${activity.id}`,
      projectId: null,
      entryType: 'activity',
      category: activity.category || 'activity',
      title: activity.title,
      subtitle: activity.organization || activity.kind || 'Activity',
      description: activity.description,
      dateLabel: activity.date || String(Math.floor(safeStart)),
      startDate: activity.startDate || activity.date,
      endDate: activity.endDate || null,
      startDecimal: safeStart,
      endDecimal: safeEnd,
      year: Math.floor(safeStart),
      isSpan: safeEnd - safeStart > 0.08,
      isOngoing: String(activity.endDate || '').toLowerCase() === 'present',
      tags: (activity.tags || []).slice(0, 4),
      metric: activity.highlight || null,
    };
  });

  return [...projectEntries, ...activityEntries].sort((a, b) => {
    if (b.startDecimal !== a.startDecimal) return b.startDecimal - a.startDecimal;
    if (b.endDecimal !== a.endDecimal) return b.endDecimal - a.endDecimal;
    return a.title.localeCompare(b.title);
  });
}

/**
 * Computes integer year ticks and axis bounds for rendering the timeline graph.
 */
export function getTimelineBounds(items = []) {
  if (!items.length) {
    const currentYear = new Date().getFullYear();
    return { minYear: currentYear - 2, maxYear: currentYear + 1, ticks: [currentYear - 2, currentYear - 1, currentYear, currentYear + 1] };
  }

  let min = Infinity;
  let max = -Infinity;
  for (const item of items) {
    min = Math.min(min, item.startDecimal);
    max = Math.max(max, item.endDecimal);
  }

  const minYear = Math.floor(min);
  const maxYear = Math.max(minYear + 1, Math.ceil(max));
  const ticks = [];
  for (let y = minYear; y <= maxYear; y += 1) {
    ticks.push(y);
  }

  return { minYear, maxYear, ticks };
}

/**
 * Groups timeline items by year in descending order.
 */
export function groupTimelineByYear(items = []) {
  const groups = new Map();
  for (const item of items) {
    const year = item.year || Math.floor(item.startDecimal);
    if (!groups.has(year)) groups.set(year, []);
    groups.get(year).push(item);
  }

  return Array.from(groups.entries())
    .sort((a, b) => b[0] - a[0])
    .map(([year, entries]) => ({ year, entries }));
}
