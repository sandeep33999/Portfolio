/**
 * Returns recommended "Further Reading / Also Should Be Read" projects
 * strictly from the same category as the current project, ordered newest-first.
 */
import { toDecimalYear } from './timeline';

export function getRelatedProjects(currentProject, allProjects = [], limit = 3) {
  if (!currentProject || !Array.isArray(allProjects)) return [];

  return allProjects
    .filter(
      (candidate) =>
        candidate.id !== currentProject.id && candidate.category === currentProject.category
    )
    .sort((a, b) => {
      const aDate = toDecimalYear(a.endDate || a.startDate || a.date) ?? 0;
      const bDate = toDecimalYear(b.endDate || b.startDate || b.date) ?? 0;
      if (bDate !== aDate) return bDate - aDate;
      return a.title.localeCompare(b.title);
    })
    .slice(0, limit);
}
