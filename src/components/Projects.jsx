import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { FiArrowRight, FiCpu, FiRadio, FiSun, FiLayers } from 'react-icons/fi';

const CATEGORY_ICONS = {
  'data-science': FiCpu,
  quantum: FiRadio,
  'green-energy': FiSun,
  software: FiLayers,
};

const CompactProjectCard = ({ project, onSelectProject }) => {
  const Icon = CATEGORY_ICONS[project.category] || FiLayers;
  const previewImg = Array.isArray(project.image) ? project.image[0] : project.image;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.28 }}
      className="group panel-surface rounded-2xl overflow-hidden flex flex-col justify-between hover:border-[#1d4ed8]/50 hover:shadow-xl hover:shadow-stone-900/[0.06] transition-all duration-300"
    >
      <button
        type="button"
        onClick={() => onSelectProject(project.id)}
        className="w-full h-full text-left flex flex-col justify-between cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] rounded-2xl"
      >
        <div>
          {/* Unified 16:10 Cover Stage */}
          <div className="relative w-full aspect-[16/10] overflow-hidden border-b border-black/10 bg-[#f4faec]">
            {previewImg ? (
              <img
                src={previewImg}
                alt={project.title}
                loading="lazy"
                className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${project.fitMode === 'contain' ? 'object-contain bg-white p-3' : 'object-cover'
                  }`}
              />
            ) : (
              <div className="w-full h-full bg-[#f4faec] p-6 flex flex-col justify-between relative">
                <div className="flex items-center justify-between">
                  <span className="p-3 rounded-xl bg-white border border-black/10 shadow-xs text-[#18181b] group-hover:text-[#1d4ed8] group-hover:border-[#1d4ed8]/30 transition-colors">
                    <Icon size={20} />
                  </span>
                  {project.metric && (
                    <span className="text-xs font-medium px-3 py-1 rounded-lg bg-white text-[#3f3f46] border border-black/10">
                      {project.metric}
                    </span>
                  )}
                </div>
                <div>
                  <p className="text-xs font-medium text-[#52525b] mb-1.5">{project.badge}</p>
                  <p className="text-base font-semibold text-[#18181b] line-clamp-2 leading-snug">
                    {project.title}
                  </p>
                </div>
              </div>
            )}

            {/* Hover CTA Pill */}
            <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/[0.06] transition-colors duration-300 flex items-end justify-end p-4">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-white text-[#18181b] border border-[#e7e5e4] shadow-md translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-200">
                <span>View Details</span>
                <FiArrowRight size={13} className="text-[#1d4ed8]" />
              </span>
            </div>
          </div>

          {/* Card Body */}
          <div className="p-6 pb-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-[#eef7df] text-[#18181b] border border-black/10">
                {project.badge}
              </span>
              {previewImg && project.metric && (
                <span className="text-xs font-medium text-[#52525b]">{project.metric}</span>
              )}
            </div>

            <h3 className="text-xl font-bold text-[#18181b] group-hover:text-[#1d4ed8] transition-colors leading-snug mb-2 line-clamp-2">
              {project.title}
            </h3>

            <p className="text-[15px] text-[#52525b] leading-relaxed line-clamp-2">
              {project.description}
            </p>
          </div>
        </div>

        {/* Card Footer */}
        <div className="px-6 pb-6 pt-3.5 border-t border-black/[0.06] flex items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {project.tech.slice(0, 4).map((t) => (
              <span
                key={t}
                className="text-xs font-medium px-2.5 py-1 rounded-md bg-[#eef7df]/80 text-[#3f3f46]"
              >
                {t}
              </span>
            ))}
            {project.tech.length > 4 && (
              <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-[#f4faec] text-[#52525b]">
                +{project.tech.length - 4}
              </span>
            )}
          </div>
          <FiArrowRight
            size={17}
            className="shrink-0 text-[#71717a] group-hover:text-[#1d4ed8] group-hover:translate-x-1 transition-all"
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
    <section id="projects" className="py-10 sm:py-12 px-4 sm:px-6 max-w-6xl mx-auto w-full min-w-0 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-8">
          <h2
            id="projects-heading"
            tabIndex={-1}
            className="text-[clamp(1.85rem,3vw,2.35rem)] font-bold text-[#18181b] leading-tight focus:outline-none"
          >
            Projects &amp; Research
          </h2>
          <p className="text-[#52525b] text-base mt-2">
            Hover over any card and click to open its full interactive detail page.
          </p>
        </div>

        {/* Single-Row Accessible Category Tablist */}
        <div
          role="tablist"
          aria-label="Project categories"
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-3 mb-9 border-b border-black/10"
        >
          {projectCategories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                id={`tab-${cat.id}`}
                aria-selected={isSelected}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative isolate flex-none cursor-pointer px-4 py-2 rounded-xl text-sm font-medium transition-colors flex items-center gap-2 ${isSelected
                  ? 'text-white'
                  : 'text-[#3f3f46] hover:text-[#18181b] hover:bg-white/60'
                  }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="projectCategoryPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-[#18181b] z-0"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
                <span
                  className={`relative z-10 text-xs px-1.5 py-0.5 rounded ${isSelected ? 'bg-white/20 text-white' : 'bg-white/70 text-[#3f3f46]'
                    }`}
                >
                  {getCategoryCount(cat.id)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Strictly 2 Projects Per Row Grid */}
        <div
          role="tabpanel"
          aria-labelledby={`tab-${activeCategory}`}
          className="grid grid-cols-1 md:grid-cols-2 gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <CompactProjectCard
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
