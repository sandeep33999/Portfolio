import { motion } from 'framer-motion';
import { FiArrowRight, FiCalendar, FiFolder } from 'react-icons/fi';
import { portfolioData, categoryMeta } from '../data/portfolioData';
import CategoryIcon from './CategoryIcon';

const Categories = ({ onSelectProject }) => {
  const { projects, projectCategories } = portfolioData;
  const categories = projectCategories.filter((c) => c.id !== 'all');

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className="space-y-8"
    >
      <div>
        <h1
          id="categories-heading"
          tabIndex={-1}
          className="text-3xl sm:text-[2.15rem] font-bold text-[var(--color-text-main)] leading-tight focus:outline-none"
        >
          Categories
        </h1>
        {/* <p className="text-sm sm:text-base text-[var(--color-text-muted)] mt-1.5">
          Explore all projects and research grouped by domain.
        </p> */}
      </div>

      <div className="space-y-5">
        {categories.map((cat) => {
          const items = projects.filter((p) => p.category === cat.id);
          if (items.length === 0) return null;
          const meta = categoryMeta[cat.id] || {
            label: cat.label,
            icon: 'layers',
          };

          return (
            <section
              key={cat.id}
              className="panel-surface rounded-2xl overflow-hidden"
            >
              <div className="px-5 py-3.5 border-b border-[var(--color-border)] flex items-center justify-between gap-3 bg-[var(--color-surface-alt)]/60">
                <div className="flex items-center gap-2.5 min-w-0">
                  <CategoryIcon
                    iconKey={meta.icon}
                    size={16}
                    className="text-[var(--color-text-muted)] shrink-0"
                  />
                  <h2 className="text-base font-bold text-[var(--color-text-main)] truncate">
                    {cat.label}
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--color-text-muted)] shrink-0">
                  <FiFolder size={13} />
                  <span>{items.length}</span>
                </span>
              </div>

              <ul className="divide-y divide-[var(--color-border)]">
                {items.map((project) => (
                  <li key={project.id}>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project.id)}
                      className="group w-full text-left px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[var(--color-surface-alt)]/70 transition-colors cursor-pointer"
                    >
                      <div className="min-w-0">
                        <h3 className="text-[15.5px] font-bold font-[Georgia,Cambria,serif] text-[var(--color-text-main)] group-hover:text-[var(--color-accent)] transition-colors leading-snug">
                          {project.title}
                        </h3>
                        <p className="text-xs text-[var(--color-text-muted)] mt-0.5 line-clamp-1">
                          {project.metric || project.badge}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        {project.date && (
                          <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--color-text-dim)]">
                            <FiCalendar size={11} />
                            <span>{project.date}</span>
                          </span>
                        )}
                        <FiArrowRight
                          size={15}
                          className="text-[var(--color-text-dim)] group-hover:text-[var(--color-accent)] group-hover:translate-x-0.5 transition-all"
                        />
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </motion.div>
  );
};

export default Categories;
