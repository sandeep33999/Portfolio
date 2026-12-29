import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiCalendar, FiTag } from 'react-icons/fi';
import { portfolioData, categoryMeta } from '../data/portfolioData';
import CategoryIcon from './CategoryIcon';

const Tags = ({ onSelectProject }) => {
  const { projects } = portfolioData;
  const [selectedTag, setSelectedTag] = useState(null);

  const tagCounts = useMemo(() => {
    const map = new Map();
    for (const project of projects) {
      for (const tech of project.tech || []) {
        map.set(tech, (map.get(tech) || 0) + 1);
      }
    }
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [projects]);

  const matchingProjects = useMemo(() => {
    if (!selectedTag) return projects;
    return projects.filter((p) => (p.tech || []).includes(selectedTag));
  }, [projects, selectedTag]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className="space-y-8"
    >
      <div>
        <h1
          id="tags-heading"
          tabIndex={-1}
          className="text-3xl sm:text-[2.15rem] font-bold text-[var(--color-text-main)] leading-tight focus:outline-none"
        >
          Tags
        </h1>
        <p className="text-sm sm:text-base text-[var(--color-text-muted)] mt-1.5">
          Filter projects by technology, framework, or research method.
        </p>
      </div>

      {/* Tag Cloud */}
      <div className="panel-surface rounded-2xl p-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedTag(null)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
            selectedTag === null
              ? 'bg-[var(--color-nav-active-bg)] text-[var(--color-nav-active-text)] border-[var(--color-border-strong)]'
              : 'bg-[var(--color-surface-alt)] text-[var(--color-text-muted)] border-[var(--color-border)] hover:text-[var(--color-text-main)]'
          }`}
        >
          <span>All Tags</span>
          <span className="font-mono text-[11px] opacity-75">{projects.length}</span>
        </button>

        {tagCounts.map(([tag, count]) => {
          const active = selectedTag === tag;
          return (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTag(active ? null : tag)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition-colors ${
                active
                  ? 'bg-[var(--color-accent)] text-white border-transparent'
                  : 'bg-[var(--color-surface-alt)] text-[var(--color-text-secondary)] border-[var(--color-border)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-text-main)]'
              }`}
            >
              <FiTag size={11} className="opacity-70" />
              <span>{tag}</span>
              <span className="font-mono text-[10px] opacity-75">{count}</span>
            </button>
          );
        })}
      </div>

      {/* Filtered List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-medium text-[var(--color-text-muted)]">
          <span>
            {selectedTag ? (
              <>
                Showing projects tagged <strong className="text-[var(--color-text-main)]">{selectedTag}</strong>
              </>
            ) : (
              'All tagged projects'
            )}
          </span>
          <span className="font-mono">{matchingProjects.length} results</span>
        </div>

        <div className="panel-surface rounded-2xl divide-y divide-[var(--color-border)] overflow-hidden">
          {matchingProjects.map((project) => {
            const meta = categoryMeta[project.category];
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project.id)}
                className="group w-full text-left px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[var(--color-surface-alt)]/70 transition-colors cursor-pointer"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    {meta && (
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[var(--color-text-muted)]">
                        <CategoryIcon
                          iconKey={meta.icon}
                          size={12}
                          className="text-[var(--color-text-dim)]"
                        />
                        <span>{meta.shortLabel}</span>
                      </span>
                    )}
                    {project.date && (
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--color-text-dim)]">
                        <FiCalendar size={11} />
                        {project.date}
                      </span>
                    )}
                  </div>

                  <h3 className="text-[15.5px] font-bold font-[Georgia,Cambria,serif] text-[var(--color-text-main)] group-hover:text-[var(--color-accent)] transition-colors leading-snug">
                    {project.title}
                  </h3>
                </div>

                <FiArrowRight
                  size={15}
                  className="shrink-0 text-[var(--color-text-dim)] group-hover:text-[var(--color-accent)] group-hover:translate-x-0.5 transition-all"
                />
              </button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

export default Tags;
