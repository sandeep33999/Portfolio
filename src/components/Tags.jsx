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
          className="text-3xl sm:text-[2.25rem] font-bold text-[var(--color-text-main)] leading-tight focus:outline-none"
        >
          Tags
        </h1>
        <p className="text-[1.08rem] text-[var(--color-text-muted)] mt-2">
          Filter projects by technology, framework, or research method.
        </p>
      </div>

      {/* Tag Cloud (standardized readable sizing) */}
      <div className="panel-surface rounded-2xl p-6 flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => setSelectedTag(null)}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-[0.94rem] font-semibold border cursor-pointer transition-colors ${
            selectedTag === null
              ? 'bg-[var(--color-text-main)] text-[var(--color-bg)] border-transparent'
              : 'bg-[var(--color-surface-alt)] text-[var(--color-text-muted)] border-[var(--color-border)] hover:text-[var(--color-text-main)]'
          }`}
        >
          <span>All Tags</span>
          <span className="font-mono text-[0.82rem] opacity-75">{projects.length}</span>
        </button>

        {tagCounts.map(([tag, count]) => {
          const active = selectedTag === tag;
          return (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTag(active ? null : tag)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-[0.94rem] font-medium border cursor-pointer transition-colors ${
                active
                  ? 'bg-[var(--color-text-main)] text-[var(--color-bg)] border-transparent'
                  : 'bg-[var(--color-surface-alt)] text-[var(--color-text-secondary)] border-[var(--color-border)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-text-main)]'
              }`}
            >
              <FiTag size={14} className="opacity-70 shrink-0" />
              <span>{tag}</span>
              <span className="font-mono text-[0.82rem] opacity-70">{count}</span>
            </button>
          );
        })}
      </div>

      {/* Filtered List */}
      <div className="space-y-3.5">
        <div className="flex items-center justify-between text-[0.92rem] font-medium text-[var(--color-text-muted)]">
          <span>
            {selectedTag ? (
              <>
                Showing projects tagged <strong className="text-[var(--color-text-main)]">{selectedTag}</strong>
              </>
            ) : (
              'All tagged projects'
            )}
          </span>
          <span className="font-mono text-[0.86rem]">{matchingProjects.length} results</span>
        </div>

        <div className="panel-surface rounded-2xl divide-y divide-[var(--color-border)] overflow-hidden">
          {matchingProjects.map((project) => {
            const meta = categoryMeta[project.category];
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project.id)}
                className="group w-full text-left px-6 py-4.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 hover:bg-[var(--color-surface-alt)]/70 transition-colors cursor-pointer"
              >
                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1">
                    {meta && (
                      <span className="inline-flex items-center gap-1.5 text-[0.84rem] font-medium text-[var(--color-text-muted)] dark:text-[var(--accent-sky)]">
                        <CategoryIcon iconKey={meta.icon} size={13} className="opacity-85" />
                        <span>{meta.shortLabel}</span>
                      </span>
                    )}
                    {project.date && (
                      <span className="inline-flex items-center gap-1.5 font-mono text-[0.82rem] text-[var(--color-text-dim)]">
                        <FiCalendar size={12} />
                        {project.date}
                      </span>
                    )}
                  </div>

                  <h3 className="text-[1.14rem] font-bold text-[var(--color-text-main)] group-hover:text-[var(--accent-sky)] transition-colors leading-snug">
                    {project.title}
                  </h3>
                </div>

                <FiArrowRight
                  size={17}
                  className="shrink-0 text-[var(--color-text-dim)] group-hover:text-[var(--accent-sky)] group-hover:translate-x-0.5 transition-all"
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
