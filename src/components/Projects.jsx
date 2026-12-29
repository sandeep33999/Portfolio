import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight, FiCalendar } from 'react-icons/fi';
import { portfolioData, categoryMeta } from '../data/portfolioData';
import CategoryIcon from './CategoryIcon';

/**
 * Balanced 2-per-row project card with a dedicated preview picture area,
 * monochrome icon + category text, prominent project date, and concise metadata.
 */
const ProjectCard = ({ project, onSelectProject }) => {
  const meta = categoryMeta[project.category] || {
    shortLabel: project.category,
    icon: 'layers',
  };
  const hasDualCover = Boolean(project.coverImageLight && project.coverImageDark);
  const hasCover = hasDualCover || Boolean(project.coverImage);
  const previewImg =
    project.coverImage || (Array.isArray(project.image) ? project.image[0] : project.image);
  const useContain = hasCover
    ? project.coverFitMode === 'contain'
    : project.fitMode === 'contain';

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      exit={{ opacity: 0, scale: 0.97 }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.22 }}
      className="group panel-surface panel-surface-interactive rounded-2xl overflow-hidden flex flex-col"
    >
      <button
        type="button"
        onClick={() => onSelectProject(project.id)}
        className="w-full h-full text-left flex flex-col justify-between cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-2xl"
      >
        <div>
          {/* Project Picture Area */}
          <div
            className={`relative w-full h-44 sm:h-48 overflow-hidden border-b border-[var(--color-border)] flex items-center justify-center ${
              hasDualCover
                ? 'bg-white dark:bg-black'
                : previewImg
                  ? useContain
                    ? 'bg-white'
                    : 'bg-[var(--color-surface-alt)]'
                  : 'bg-[var(--color-surface-alt)]'
            }`}
          >
            {hasDualCover ? (
              <>
                <img
                  src={project.coverImageLight}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover dark:hidden transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <img
                  src={project.coverImageDark}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover hidden dark:block transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </>
            ) : previewImg ? (
              <img
                src={previewImg}
                alt={project.title}
                loading="lazy"
                className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.03] ${
                  useContain ? 'object-contain p-3 bg-white' : 'object-cover'
                }`}
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-2.5 p-5 text-center">
                <CategoryIcon
                  iconKey={meta.icon}
                  size={28}
                  className="text-[var(--color-text-dim)] group-hover:text-[var(--color-text-main)] transition-colors"
                />
                {project.metric && (
                  <span className="font-mono text-xs text-[var(--color-text-muted)]">
                    {project.metric}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Card Body */}
          <div className="p-4 sm:p-5 pb-3">
            {/* Category + Date Row */}
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 mb-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-text-muted)]">
                <CategoryIcon iconKey={meta.icon} size={12} className="text-[var(--color-text-dim)]" />
                <span>{meta.shortLabel}</span>
              </span>

              {project.date && (
                <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--color-text-dim)]">
                  <FiCalendar size={11} />
                  {project.date}
                </span>
              )}
            </div>

            <h3 className="text-[16.5px] font-bold font-[Georgia,Cambria,serif] text-[var(--color-text-main)] group-hover:text-[var(--color-accent)] transition-colors leading-snug line-clamp-2 mb-1.5">
              {project.title}
            </h3>

            <p className="text-[13.5px] font-[Georgia,Cambria,serif] text-[#2e1a47] dark:text-[#e2d9f3] leading-relaxed line-clamp-2">
              {project.description}
            </p>
          </div>
        </div>

        {/* Footer: Tech Chips + Arrow */}
        <div className="px-4 sm:px-5 pb-4 pt-2.5 border-t border-[var(--color-border)] flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5 min-w-0 overflow-hidden">
            {project.tech.slice(0, 3).map((t) => (
              <span
                key={t}
                className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-[var(--color-surface-alt)] text-[var(--color-text-secondary)] border border-[var(--color-border)] truncate max-w-[130px]"
              >
                {t}
              </span>
            ))}
            {project.tech.length > 3 && (
              <span className="text-[11px] font-mono px-1.5 py-0.5 text-[var(--color-text-dim)]">
                +{project.tech.length - 3}
              </span>
            )}
          </div>
          <FiArrowRight
            size={15}
            className="shrink-0 text-[var(--color-text-dim)] group-hover:text-[var(--color-accent)] group-hover:translate-x-0.5 transition-all"
          />
        </div>
      </button>
    </motion.article>
  );
};

const Projects = ({ onSelectProject }) => {
  const { projects, projectCategories } = portfolioData;
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProjects =
    activeCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const getCategoryCount = (catId) =>
    catId === 'all' ? projects.length : projects.filter((p) => p.category === catId).length;

  return (
    <section id="projects" className="pb-10 w-full min-w-0">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <h1 id="projects-heading" tabIndex={-1} className="sr-only">
          Projects &amp; Research
        </h1>

        {/* Single-Row Accessible Category Tablist */}
        <div
          role="tablist"
          aria-label="Project categories"
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-3 mb-6 border-b border-[var(--color-border)]"
        >
          {projectCategories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            const meta = categoryMeta[cat.id];
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                id={`tab-${cat.id}`}
                aria-selected={isSelected}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative isolate flex-none cursor-pointer px-3 py-1.5 rounded-lg text-[13px] font-medium transition-colors flex items-center gap-2 ${
                  isSelected
                    ? 'text-[var(--color-nav-active-text)]'
                    : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-main)] hover:bg-[var(--color-surface-alt)]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="projectCategoryPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-[var(--color-nav-active-bg)] border border-[var(--color-border-strong)] z-0"
                  />
                )}
                {meta && (
                  <CategoryIcon
                    iconKey={meta.icon}
                    size={13}
                    className="relative z-10 text-[var(--color-text-dim)]"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
                <span
                  className={`relative z-10 font-mono text-[11px] px-1.5 py-0.5 rounded ${
                    isSelected
                      ? 'bg-[var(--color-surface)] text-[var(--color-text-main)]'
                      : 'bg-[var(--color-surface-alt)] text-[var(--color-text-dim)]'
                  }`}
                >
                  {getCategoryCount(cat.id)}
                </span>
              </button>
            );
          })}
        </div>

        {/* 2 Projects Per Row Grid */}
        <div
          role="tabpanel"
          aria-labelledby={`tab-${activeCategory}`}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelectProject={onSelectProject}
              />
            ))}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
