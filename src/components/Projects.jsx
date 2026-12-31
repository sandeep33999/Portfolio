import { useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { FiArrowUpRight, FiCalendar } from 'react-icons/fi';
import { portfolioData, categoryMeta } from '../data/portfolioData';
import CategoryIcon from './CategoryIcon';

const CATEGORY_TONE_CLASS = {
  quantum: 'text-[var(--accent-sky)]',
  'data-science': 'text-[var(--accent-violet)]',
  'green-energy': 'text-[var(--accent-indigo)]',
  software: 'text-[var(--accent-rose)]',
};

/**
 * Scroll-reactive project card with smooth up/down depth parallax,
 * subtle desktop pointer tilt, specular spotlight, and dark-mode semantic hues.
 */
const ProjectCard = ({ project, onSelectProject, featured = false }) => {
  const cardRef = useRef(null);
  const prefersReduced = useReducedMotion();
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
  const isDiagram = Boolean(project.darkInvertCover || useContain);

  // Scroll-linked physical glide & inner media parallax (works scrolling both up and down)
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });
  const cardY = useTransform(scrollYProgress, [0, 0.5, 1], prefersReduced ? [0, 0, 0] : [18, 0, -14]);
  const mediaY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced || isDiagram ? ['0%', '0%'] : ['-2%', '2%']
  );

  // Subtle pointer spotlight & gentle 3D tilt (desktop hover only)
  const [spot, setSpot] = useState({ x: 0, y: 0, active: false });
  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const rotateX = useSpring(rawRx, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rawRy, { stiffness: 260, damping: 24 });

  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - r.left;
    const py = e.clientY - r.top;
    setSpot({ x: px, y: py, active: true });
    if (!prefersReduced) {
      const nx = (px / r.width - 0.5) * 2;
      const ny = (py / r.height - 0.5) * 2;
      rawRy.set(nx * 2.1);
      rawRx.set(-ny * 2.1);
    }
  };

  const handleLeave = () => {
    setSpot((s) => ({ ...s, active: false }));
    rawRx.set(0);
    rawRy.set(0);
  };

  const toneClass = CATEGORY_TONE_CLASS[project.category] || 'text-[var(--color-text-dim)]';

  return (
    <motion.div ref={cardRef} style={{ y: cardY, perspective: 1100 }} className="h-full">
      <motion.article
        layout
        initial={{ opacity: 1, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.04 }}
        exit={{ opacity: 0, scale: 0.98 }}
        style={prefersReduced ? undefined : { rotateX, rotateY }}
        whileHover={prefersReduced ? undefined : { y: -5 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="group panel-surface panel-surface-interactive card-perspective h-full rounded-2xl overflow-hidden flex flex-col"
      >
        {/* Subtle cursor spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-20 rounded-2xl"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(380px circle at ${spot.x}px ${spot.y}px, rgba(125,211,252,0.11), transparent 72%)`,
          }}
        />

        <button
          type="button"
          onClick={() => onSelectProject(project.id)}
          className="relative z-10 w-full h-full text-left flex flex-col justify-between cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-text-main)] rounded-2xl"
        >
          <div>
            {/* Clean 16:9.2 visual stage with scroll-linked depth parallax */}
            <div
              className={`relative w-full overflow-hidden border-b border-[var(--color-border)] flex items-center justify-center aspect-[16/9.2] ${
                hasDualCover
                  ? 'bg-white dark:bg-[#0c0d10]'
                  : isDiagram
                    ? 'diagram-plate'
                    : 'bg-[var(--color-surface-alt)]'
              }`}
            >
              {hasDualCover ? (
                <motion.div
                  style={{ y: mediaY }}
                  className="w-full h-full scale-[1.04] group-hover:scale-[1.07] transition-transform duration-700 ease-out"
                >
                  <img
                    src={project.coverImageLight}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top dark:hidden"
                  />
                  <img
                    src={project.coverImageDark}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top hidden dark:block"
                  />
                </motion.div>
              ) : previewImg ? (
                <motion.img
                  src={previewImg}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  style={{ y: mediaY }}
                  className={`w-full h-full transition-transform duration-700 ease-out ${
                    isDiagram
                      ? `${useContain ? 'object-contain p-4' : 'object-cover'} img-adaptive-diagram group-hover:scale-[1.035]`
                      : 'object-cover scale-[1.05] group-hover:scale-[1.09] img-adaptive-photo'
                  }`}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-6 text-center">
                  <CategoryIcon iconKey={meta.icon} size={28} className={toneClass} />
                </div>
              )}

              {/* Subtle top-right arrow cue on hover */}
              <span
                aria-hidden="true"
                className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[var(--color-surface)]/90 dark:bg-[#0c0d10]/85 border border-[var(--color-border-strong)] backdrop-blur-md flex items-center justify-center text-[var(--color-text-main)] dark:text-[var(--accent-sky)] opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300"
              >
                <FiArrowUpRight size={16} />
              </span>
            </div>

            {/* Spacious card body (bottom metadata row removed) */}
            <div className="p-6 sm:p-7 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <span className={`inline-flex items-center gap-1.5 font-mono text-[0.82rem] uppercase tracking-[0.06em] ${toneClass}`}>
                  <CategoryIcon iconKey={meta.icon} size={14} />
                  <span>{meta.shortLabel}</span>
                </span>
                {project.date && (
                  <span className="inline-flex items-center gap-1.5 font-mono text-[0.82rem] text-[var(--color-text-dim)]">
                    <FiCalendar size={13} />
                    {project.date}
                  </span>
                )}
              </div>

              <h3
                className={`${
                  featured ? 'text-[1.35rem] sm:text-[1.46rem]' : 'text-[1.22rem] sm:text-[1.28rem]'
                } font-semibold tracking-[-0.025em] text-[var(--color-text-main)] leading-[1.28] line-clamp-2`}
              >
                {project.shortTitle || project.title}
              </h3>

              <p className="text-[1.06rem] text-[var(--color-text-muted)] leading-[1.68] line-clamp-3">
                {project.summary || project.description}
              </p>
            </div>
          </div>
        </button>
      </motion.article>
    </motion.div>
  );
};

const Projects = ({ onSelectProject }) => {
  const { projects, projectCategories } = portfolioData;
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProjects =
    activeCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const featuredProjects =
    activeCategory === 'all' ? filteredProjects.filter((p) => p.featured) : [];
  const remainingProjects =
    activeCategory === 'all'
      ? filteredProjects.filter((p) => !p.featured)
      : filteredProjects;

  const getCategoryCount = (catId) =>
    catId === 'all' ? projects.length : projects.filter((p) => p.category === catId).length;

  return (
    <section id="projects" className="py-12 sm:py-16 w-full min-w-0 border-t border-[var(--color-border)]">
      <motion.div
        initial={{ opacity: 1, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="mb-8">
          <p className="font-mono text-[0.82rem] uppercase tracking-[0.14em] text-[var(--color-text-dim)] dark:text-[var(--accent-sky)] mb-2">
            Archive
          </p>
          <h2
            id="projects-heading"
            tabIndex={-1}
            className="text-[clamp(1.75rem,1.25rem+1.8vw,2.35rem)] font-bold tracking-[-0.03em] text-[var(--color-text-main)] leading-tight focus:outline-none"
          >
            Selected Work
          </h2>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Project categories"
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-4 mb-9 border-b border-[var(--color-border)]"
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
                className={`relative isolate flex-none cursor-pointer px-4 py-2.5 rounded-full text-[0.94rem] font-medium transition-colors flex items-center gap-2 ${
                  isSelected
                    ? 'text-[var(--color-bg)]'
                    : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-main)] hover:bg-[var(--color-surface-alt)]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="projectCategoryPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[var(--color-text-main)] z-0"
                  />
                )}
                {meta && (
                  <CategoryIcon
                    iconKey={meta.icon}
                    size={14}
                    className="relative z-10 opacity-80"
                  />
                )}
                <span className="relative z-10 whitespace-nowrap">{cat.label}</span>
                <span
                  className={`relative z-10 font-mono text-[0.82rem] ${
                    isSelected ? 'opacity-75' : 'text-[var(--color-text-dim)]'
                  }`}
                >
                  {getCategoryCount(cat.id)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Featured Spotlight Pair */}
        {featuredProjects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mb-12">
            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                featured
                onSelectProject={onSelectProject}
              />
            ))}
          </div>
        )}

        {/* Spacious Project Grid */}
        <div
          role="tabpanel"
          aria-labelledby={`tab-${activeCategory}`}
          className="grid grid-cols-1 md:grid-cols-2 gap-7"
        >
          <AnimatePresence mode="popLayout">
            {remainingProjects.map((project) => (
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
