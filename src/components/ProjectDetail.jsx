import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { portfolioData, categoryMeta } from '../data/portfolioData';
import { ProjectVisualStage } from './ProjectVisuals';
import ArchitectureDiagram from './ArchitectureDiagram';
import ProjectConclusion from './ProjectConclusion';
import CategoryIcon from './CategoryIcon';
import { architectureDiagrams } from '../data/architectureDiagrams';
import { getRelatedProjects } from '../utils/recommendations';
import {
  FiArrowLeft,
  FiArrowRight,
  FiGithub,
  FiFileText,
  FiExternalLink,
  FiChevronLeft,
  FiChevronRight,
  FiPause,
  FiPlay,
  FiMaximize2,
  FiX,
  FiCalendar,
  FiBookOpen,
} from 'react-icons/fi';

const DetailCarousel = ({ images, altText, fitMode = 'cover', onZoom }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || images.length <= 1) return undefined;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [images.length, isPaused]);

  const isContain = fitMode === 'contain';

  return (
    <div
      className={`w-full h-full relative overflow-hidden group/carousel ${isContain ? 'bg-white' : 'bg-[var(--color-surface-alt)]'
        }`}
    >
      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt={`${altText} slide ${index + 1}`}
          onClick={() => onZoom && onZoom(images, currentIndex, altText, fitMode)}
          className={`absolute inset-0 w-full h-full cursor-zoom-in transition-opacity duration-700 ${isContain ? 'object-contain p-3 sm:p-5' : 'object-cover'
            } ${index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
        />
      ))}

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)}
            aria-label="Previous slide"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-30 bg-[var(--color-surface)]/92 hover:bg-[var(--color-surface)] text-[var(--color-text-main)] p-2.5 rounded-full border border-[var(--color-border-strong)] shadow-md opacity-0 group-hover/carousel:opacity-100 focus:opacity-100 transition-opacity cursor-pointer"
          >
            <FiChevronLeft size={18} />
          </button>

          <button
            type="button"
            onClick={() => setCurrentIndex((prev) => (prev + 1) % images.length)}
            aria-label="Next slide"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-30 bg-[var(--color-surface)]/92 hover:bg-[var(--color-surface)] text-[var(--color-text-main)] p-2.5 rounded-full border border-[var(--color-border-strong)] shadow-md opacity-0 group-hover/carousel:opacity-100 focus:opacity-100 transition-opacity cursor-pointer"
          >
            <FiChevronRight size={18} />
          </button>
        </>
      )}

      <div className="absolute bottom-3 right-3 z-30 flex items-center gap-1.5">
        <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-[var(--color-surface)]/92 text-[var(--color-text-main)] border border-[var(--color-border-strong)] shadow-xs backdrop-blur-sm">
          {currentIndex + 1} / {images.length}
        </span>
        {images.length > 1 && (
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
            className="p-1.5 rounded-md bg-[var(--color-surface)]/92 hover:bg-[var(--color-surface)] text-[var(--color-text-main)] border border-[var(--color-border-strong)] shadow-xs backdrop-blur-sm cursor-pointer"
          >
            {isPaused ? <FiPlay size={13} /> : <FiPause size={13} />}
          </button>
        )}
        {onZoom && (
          <button
            type="button"
            onClick={() => onZoom(images, currentIndex, altText, fitMode)}
            aria-label="Inspect full size"
            className="p-1.5 rounded-md bg-[var(--color-surface)]/92 hover:bg-[var(--color-surface)] text-[var(--color-text-main)] border border-[var(--color-border-strong)] shadow-xs backdrop-blur-sm cursor-pointer"
          >
            <FiMaximize2 size={13} />
          </button>
        )}
      </div>
    </div>
  );
};

const FurtherReadingCard = ({ item, meta, onSelectProject }) => {
  const hasDualCover = Boolean(item.coverImageLight && item.coverImageDark);
  const hasCover = hasDualCover || Boolean(item.coverImage);
  const previewImg =
    item.coverImage || (Array.isArray(item.image) ? item.image[0] : item.image);
  const useContain = hasCover
    ? item.coverFitMode === 'contain'
    : item.fitMode === 'contain';

  return (
    <motion.button
      type="button"
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      onClick={() => onSelectProject(item.id)}
      className="group text-left panel-surface panel-surface-interactive rounded-2xl overflow-hidden flex flex-col justify-between cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
    >
      <div>
        <div
          className={`relative w-full h-28 overflow-hidden border-b border-[var(--color-border)] flex items-center justify-center ${hasDualCover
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
                src={item.coverImageLight}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover dark:hidden transition-transform duration-500 group-hover:scale-105"
              />
              <img
                src={item.coverImageDark}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover hidden dark:block transition-transform duration-500 group-hover:scale-105"
              />
            </>
          ) : previewImg ? (
            <img
              src={previewImg}
              alt={item.title}
              loading="lazy"
              className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${useContain ? 'object-contain p-2 bg-white' : 'object-cover'
                }`}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <CategoryIcon
                iconKey={meta.icon}
                size={22}
                className="text-[var(--color-text-dim)] group-hover:text-[var(--color-text-main)] transition-colors"
              />
            </div>
          )}
        </div>

        <div className="p-4">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[var(--color-text-muted)]">
              <CategoryIcon iconKey={meta.icon} size={12} className="text-[var(--color-text-dim)]" />
              <span>{meta.shortLabel}</span>
            </span>
            {item.date && (
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--color-text-dim)]">
                <FiCalendar size={11} />
                {item.date}
              </span>
            )}
          </div>

          <h3 className="text-[15.5px] font-bold font-[Georgia,Cambria,serif] text-[var(--color-text-main)] group-hover:text-[var(--color-accent)] transition-colors leading-snug line-clamp-2 mb-1.5">
            {item.title}
          </h3>

          <p className="text-[13px] font-[Georgia,Cambria,serif] text-[#2e1a47] dark:text-[#e2d9f3] leading-relaxed line-clamp-2">
            {item.description}
          </p>
        </div>
      </div>

      <div className="px-4 pb-3.5 pt-2 border-t border-[var(--color-border)] flex items-center justify-between text-xs font-medium text-[var(--color-text-muted)] group-hover:text-[var(--color-accent)] transition-colors">
        <span>{item.metric || 'Read project'}</span>
        <FiArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
      </div>
    </motion.button>
  );
};

const ProjectDetail = ({ project, onBack, onSelectProject }) => {
  const [stageHovered, setStageHovered] = useState(false);
  const [reportNote, setReportNote] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const dialogRef = useRef(null);

  const allProjects = portfolioData.projects;
  const currentIdx = allProjects.findIndex((p) => p.id === project.id);
  const prevProject = allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(currentIdx + 1) % allProjects.length];

  const meta = categoryMeta[project.category] || {
    label: project.category,
    shortLabel: project.category,
    icon: 'layers',
  };

  const furtherReading = getRelatedProjects(project, allProjects, 3);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (lightbox && !dialog.open) {
      dialog.showModal();
    } else if (!lightbox && dialog.open) {
      dialog.close();
    }

    const handlePointerClick = (event) => {
      if (!('closedBy' in HTMLDialogElement.prototype) && event.target === dialog) {
        setLightbox(null);
      }
    };
    const handleClose = () => setLightbox(null);

    dialog.addEventListener('click', handlePointerClick);
    dialog.addEventListener('close', handleClose);
    return () => {
      dialog.removeEventListener('click', handlePointerClick);
      dialog.removeEventListener('close', handleClose);
    };
  }, [lightbox]);

  const handleReportClick = (e) => {
    if (project.report === '#') {
      e.preventDefault();
      setReportNote(true);
      setTimeout(() => setReportNote(false), 3000);
    }
  };

  return (
    <motion.div
      key={project.id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className="space-y-8"
    >
      {/* Top Action Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl panel-surface panel-surface-interactive text-sm font-semibold text-[var(--color-text-main)] hover:text-[var(--color-accent)] transition-colors cursor-pointer"
        >
          <FiArrowLeft size={15} />
          <span>Back to Projects</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectProject(prevProject.id)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl panel-surface panel-surface-interactive text-xs font-semibold text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] cursor-pointer transition-colors"
          >
            <FiArrowLeft size={13} />
            <span>Previous</span>
          </button>
          <button
            type="button"
            onClick={() => onSelectProject(nextProject.id)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl panel-surface panel-surface-interactive text-xs font-semibold text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] cursor-pointer transition-colors"
          >
            <span>Next</span>
            <FiArrowRight size={13} />
          </button>
        </div>
      </div>

      {/* Main Showcase Panel (Project Explanation) */}
      <article className="panel-surface rounded-2xl p-5 sm:p-8 space-y-7">
        <div className="space-y-3.5">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[var(--color-text-muted)]">
            <span className="inline-flex items-center gap-1.5 font-medium text-[var(--color-text-main)]">
              <CategoryIcon iconKey={meta.icon} size={13} className="text-[var(--color-text-dim)]" />
              <span>{meta.label}</span>
            </span>

            {project.date && (
              <span className="inline-flex items-center gap-1.5 font-mono">
                <FiCalendar size={12} className="text-[var(--color-text-dim)]" />
                <span>{project.date}</span>
              </span>
            )}

            <span className="text-[var(--color-text-dim)]">·</span>
            <span>{project.badge}</span>

            {project.metric && (
              <>
                <span className="text-[var(--color-text-dim)]">·</span>
                <span className="font-medium text-[var(--color-text-secondary)]">
                  {project.metric}
                </span>
              </>
            )}
          </div>

          <h1
            id="detail-heading"
            tabIndex={-1}
            className="text-2xl sm:text-[2rem] font-bold font-[Georgia,Cambria,serif] text-[var(--color-text-main)] leading-tight focus:outline-none"
          >
            {project.title}
          </h1>

          {project.authors && (
            <p className="text-sm text-emerald-600 dark:text-emerald-400 font-medium">
              Authors: {project.authors}
            </p>
          )}

          <p className="text-[15.5px] sm:text-[16.5px] font-[Georgia,Cambria,serif] text-[#2e1a47] dark:text-[#e2d9f3] leading-relaxed max-w-4xl">
            {project.description}
          </p>
        </div>

        {/* Full Interactive Media / Static Grid / Simulation Stage (omitted when hideVisualStage is true) */}
        {!project.hideVisualStage && (
          project.staticImages?.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {project.staticImages.map((imgObj, idx) => {
                const src = typeof imgObj === 'string' ? imgObj : imgObj.src;
                const caption = typeof imgObj === 'string' ? null : imgObj.caption;
                return (
                  <figure
                    key={idx}
                    className="rounded-xl overflow-hidden border border-[var(--color-border)] bg-white flex flex-col justify-between"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({
                          images: project.staticImages.map((item) =>
                            typeof item === 'string' ? item : item.src
                          ),
                          index: idx,
                          title: project.title,
                          fitMode: 'contain',
                        })
                      }
                      className="flex-1 flex items-center justify-center p-3 sm:p-4 cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
                    >
                      <img
                        src={src}
                        alt={caption || `${project.title} figure ${idx + 1}`}
                        loading="lazy"
                        className="w-full h-44 sm:h-48 object-contain"
                      />
                    </button>
                    {caption && (
                      <figcaption className="px-3 py-2 text-xs font-medium text-center text-zinc-700 bg-zinc-50 border-t border-zinc-200 font-[Georgia,Cambria,serif]">
                        {caption}
                      </figcaption>
                    )}
                  </figure>
                );
              })}
            </div>
          ) : (
            <div
              onMouseEnter={() => setStageHovered(true)}
              onMouseLeave={() => setStageHovered(false)}
              className="w-full rounded-xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface-alt)]"
            >
              {project.image ? (
                <div className="w-full aspect-[16/9] max-h-[500px] relative">
                  {Array.isArray(project.image) ? (
                    <DetailCarousel
                      key={project.id}
                      images={project.image}
                      altText={project.title}
                      fitMode={project.fitMode || 'cover'}
                      onZoom={(images, index, title, fitMode) =>
                        setLightbox({ images, index, title, fitMode })
                      }
                    />
                  ) : (
                    <img
                      src={project.image}
                      alt={project.title}
                      onClick={() =>
                        setLightbox({
                          images: [project.image],
                          index: 0,
                          title: project.title,
                          fitMode: project.fitMode || 'cover',
                        })
                      }
                      className={`w-full h-full cursor-zoom-in ${
                        project.fitMode === 'contain'
                          ? 'object-contain bg-white p-3 sm:p-5'
                          : 'object-cover'
                      }`}
                    />
                  )}
                </div>
              ) : (
                <div className="w-full min-h-[340px] sm:min-h-[380px] flex dark:bg-[#0d0d13]">
                  <ProjectVisualStage projectId={project.id} isHovered={stageHovered} />
                </div>
              )}
            </div>
          )
        )}

        {/* Highlights & Tech Stack */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-7 pt-1">
          <div className="xl:col-span-7 space-y-3.5">
            <h2 className="text-lg font-bold text-[#000080] dark:text-[#93c5fd]">
              Key Highlights &amp; Methodology
            </h2>
            <ul className="space-y-3 text-[14.5px] sm:text-[15.5px] font-[Georgia,Cambria,serif] text-[#2e1a47] dark:text-[#e2d9f3]">
              {project.features.map((feature, idx) => {
                const colonIdx = feature.indexOf(': ');
                const hasHeading = colonIdx > 0 && colonIdx <= 68 && !feature.slice(0, colonIdx).includes('http');
                return (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-0.5 font-bold shrink-0 text-[var(--color-text-dim)]">
                      ▸
                    </span>
                    <span className="leading-relaxed">
                      {hasHeading ? (
                        <>
                          <strong className="font-semibold text-[var(--color-text-main)]">
                            {feature.slice(0, colonIdx + 1)}
                          </strong>
                          {feature.slice(colonIdx + 1)}
                        </>
                      ) : (
                        feature
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="xl:col-span-5 space-y-5">
            <div>
              <h2 className="text-lg font-bold text-[#000080] dark:text-[#93c5fd] mb-3">
                Technologies &amp; Tools
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-medium px-2.5 py-1 rounded-lg bg-[var(--color-surface-alt)] text-[var(--color-text-main)] border border-[var(--color-border)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--color-border)] flex flex-wrap items-center gap-2.5">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-[var(--color-text-main)] text-[var(--color-bg)] hover:bg-[var(--color-accent)] hover:text-white transition-colors"
                >
                  <FiGithub size={15} />
                  <span>Source Code</span>
                </a>
              )}
              {project.report && (
                <a
                  href={project.report}
                  target={project.report === '#' ? undefined : '_blank'}
                  rel={project.report === '#' ? undefined : 'noopener noreferrer'}
                  onClick={handleReportClick}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-[var(--color-surface-alt)] text-[var(--color-text-main)] border border-[var(--color-border-strong)] hover:border-[var(--color-accent)] transition-colors"
                >
                  <FiFileText size={15} />
                  <span>{reportNote ? 'PDF / PPT Upload Pending' : 'Report / Slides'}</span>
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-[var(--color-accent)] text-white hover:opacity-90 transition-opacity"
                >
                  <FiExternalLink size={15} />
                  <span>Live Preview</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </article>

      {/* Conclusion & Future Scope (when defined for this project) */}
      {project.conclusion && <ProjectConclusion conclusion={project.conclusion} />}

      {/* Interactive Repository Architecture Diagram (when defined for this project) */}
      {architectureDiagrams[project.id] && (
        <ArchitectureDiagram diagram={architectureDiagrams[project.id]} />
      )}

      {/* Further Reading / Also Should Be Read — Same Category Recommendations */}
      {furtherReading.length > 0 && (
        <section
          aria-labelledby="further-reading-heading"
          className="pt-6 border-t border-[var(--color-border)]"
        >
          <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider mb-1 text-[var(--color-text-muted)]">
                <FiBookOpen size={13} />
                <span>Further Reading</span>
              </div>
              <h2
                id="further-reading-heading"
                className="text-xl sm:text-2xl font-bold text-[var(--color-text-main)]"
              >
                Also Should Be Read
              </h2>
              <p className="text-sm text-[var(--color-text-muted)] mt-0.5">
                More work from <span className="text-[var(--color-text-main)] font-medium">{meta.label}</span>.
              </p>
            </div>
            <button
              type="button"
              onClick={onBack}
              className="text-xs font-semibold text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors cursor-pointer"
            >
              View all projects →
            </button>
          </div>

          <div
            className={`grid grid-cols-1 gap-4 ${furtherReading.length === 1
              ? 'md:grid-cols-1 max-w-md'
              : furtherReading.length === 2
                ? 'md:grid-cols-2'
                : 'md:grid-cols-3'
              }`}
          >
            {furtherReading.map((item) => (
              <FurtherReadingCard
                key={item.id}
                item={item}
                meta={meta}
                onSelectProject={onSelectProject}
              />
            ))}
          </div>
        </section>
      )}

      {/* Native Lightbox Modal */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="lightbox-title"
        className="m-auto w-[min(94vw,1080px)] max-h-[90vh] rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border-strong)] text-[var(--color-text-main)] p-0 shadow-2xl"
      >
        {lightbox && (
          <div className="flex flex-col max-h-[90vh]">
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[var(--color-border)]">
              <h2 id="lightbox-title" className="text-sm sm:text-base font-semibold truncate">
                {lightbox.title}{' '}
                <span className="font-mono text-xs text-[var(--color-text-dim)] ml-2">
                  ({lightbox.index + 1} / {lightbox.images.length})
                </span>
              </h2>
              <button
                type="button"
                autoFocus
                onClick={() => setLightbox(null)}
                aria-label="Close preview"
                className="p-2 rounded-lg bg-[var(--color-surface-alt)] hover:bg-[var(--color-surface-hover)] text-[var(--color-text-main)] cursor-pointer transition-colors"
              >
                <FiX size={18} />
              </button>
            </div>

            <div className="relative flex-1 min-h-[300px] sm:min-h-[480px] flex items-center justify-center p-4 bg-[var(--color-bg)]">
              <img
                src={lightbox.images[lightbox.index]}
                alt={`${lightbox.title} slide ${lightbox.index + 1}`}
                className="max-h-[72vh] w-auto max-w-full rounded-lg object-contain bg-white shadow-md"
              />

              {lightbox.images.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setLightbox((prev) => ({
                        ...prev,
                        index: (prev.index - 1 + prev.images.length) % prev.images.length,
                      }))
                    }
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[var(--color-surface)] hover:bg-[var(--color-surface-hover)] text-[var(--color-text-main)] border border-[var(--color-border-strong)] shadow-md cursor-pointer"
                  >
                    <FiChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() =>
                      setLightbox((prev) => ({
                        ...prev,
                        index: (prev.index + 1) % prev.images.length,
                      }))
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[var(--color-surface)] hover:bg-[var(--color-surface-hover)] text-[var(--color-text-main)] border border-[var(--color-border-strong)] shadow-md cursor-pointer"
                  >
                    <FiChevronRight size={20} />
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </dialog>
    </motion.div>
  );
};

export default ProjectDetail;
