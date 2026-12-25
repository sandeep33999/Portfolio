import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { ProjectVisualStage } from './ProjectVisuals';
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
      className={`w-full h-full relative overflow-hidden group/carousel ${isContain ? 'bg-white' : 'bg-[#f4f3ef]'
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
            className="absolute left-3 top-1/2 -translate-y-1/2 z-30 bg-white/95 hover:bg-white text-[#18181b] p-2.5 rounded-full border border-[#e7e5e4] shadow-md opacity-0 group-hover/carousel:opacity-100 focus:opacity-100 transition-opacity cursor-pointer"
          >
            <FiChevronLeft size={18} />
          </button>

          <button
            type="button"
            onClick={() => setCurrentIndex((prev) => (prev + 1) % images.length)}
            aria-label="Next slide"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-30 bg-white/95 hover:bg-white text-[#18181b] p-2.5 rounded-full border border-[#e7e5e4] shadow-md opacity-0 group-hover/carousel:opacity-100 focus:opacity-100 transition-opacity cursor-pointer"
          >
            <FiChevronRight size={18} />
          </button>
        </>
      )}

      <div className="absolute bottom-3 right-3 z-30 flex items-center gap-1.5">
        <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-white/95 text-[#18181b] border border-[#e7e5e4] shadow-xs">
          {currentIndex + 1} / {images.length}
        </span>
        {images.length > 1 && (
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
            className="p-1.5 rounded-md bg-white/95 hover:bg-white text-[#18181b] border border-[#e7e5e4] shadow-xs cursor-pointer"
          >
            {isPaused ? <FiPlay size={13} /> : <FiPause size={13} />}
          </button>
        )}
        {onZoom && (
          <button
            type="button"
            onClick={() => onZoom(images, currentIndex, altText, fitMode)}
            aria-label="Inspect full size"
            className="p-1.5 rounded-md bg-white/95 hover:bg-white text-[#18181b] border border-[#e7e5e4] shadow-xs cursor-pointer"
          >
            <FiMaximize2 size={13} />
          </button>
        )}
      </div>
    </div>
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
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="pt-28 pb-20 px-4 sm:px-6 max-w-6xl mx-auto relative z-10"
    >
      {/* Top Breadcrumb & Prev/Next Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl panel-surface text-sm font-semibold text-[#18181b] hover:text-[#1d4ed8] hover:border-[#1d4ed8]/40 transition-colors cursor-pointer"
        >
          <FiArrowLeft size={16} />
          <span>Back to All Projects</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectProject(prevProject.id)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl panel-surface text-xs font-semibold text-[#3f3f46] hover:text-[#1d4ed8] cursor-pointer"
          >
            <FiArrowLeft size={14} />
            <span>Previous</span>
          </button>
          <button
            type="button"
            onClick={() => onSelectProject(nextProject.id)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl panel-surface text-xs font-semibold text-[#3f3f46] hover:text-[#1d4ed8] cursor-pointer"
          >
            <span>Next</span>
            <FiArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* Main Showcase Panel */}
      <div className="panel-surface rounded-3xl p-6 sm:p-10 space-y-8">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold px-3 py-1 rounded-lg bg-[#f4f3ef] text-[#3f3f46] border border-[#e7e5e4]">
              {project.badge}
            </span>
            {project.metric && (
              <span className="text-xs font-semibold px-3 py-1 rounded-lg bg-white text-[#1d4ed8] border border-[#e7e5e4]">
                {project.metric}
              </span>
            )}
          </div>

          <h1
            id="detail-heading"
            tabIndex={-1}
            className="text-2xl sm:text-4xl font-bold text-[#18181b] leading-tight focus:outline-none"
          >
            {project.title}
          </h1>

          {project.authors && (
            <p className="text-sm text-[#1d4ed8] font-medium">Authors: {project.authors}</p>
          )}

          <p className="text-base sm:text-lg text-[#52525b] leading-relaxed max-w-4xl">
            {project.description}
          </p>
        </div>

        {/* Full Interactive Media / Simulation Stage */}
        <div
          onMouseEnter={() => setStageHovered(true)}
          onMouseLeave={() => setStageHovered(false)}
          className="w-full rounded-2xl overflow-hidden border border-[#e7e5e4] bg-[#f4f3ef] shadow-xs"
        >
          {project.image ? (
            <div className="w-full aspect-[16/9] max-h-[540px] relative">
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
                      fitMode: 'cover',
                    })
                  }
                  className="w-full h-full object-cover cursor-zoom-in"
                />
              )}
            </div>
          ) : (
            <div className="w-full min-h-[340px] sm:min-h-[390px] flex">
              <ProjectVisualStage projectId={project.id} isHovered={stageHovered} />
            </div>
          )}
        </div>

        {/* Highlights & Tech Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-lg font-bold text-[#18181b]">Key Highlights &amp; Methodology</h2>
            <ul className="space-y-3 text-sm sm:text-base text-[#3f3f46]">
              {project.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="text-[#1d4ed8] mt-1 font-bold">▸</span>
                  <span className="leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="text-lg font-bold text-[#18181b] mb-3">Technologies &amp; Tools</h2>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs sm:text-sm font-medium px-3 py-1.5 rounded-xl bg-[#f4f3ef] text-[#18181b] border border-[#e7e5e4]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#e7e5e4] flex flex-wrap items-center gap-3">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#18181b] text-white hover:bg-[#1d4ed8] transition-colors"
                >
                  <FiGithub size={16} />
                  <span>Source Code</span>
                </a>
              )}
              {project.report && (
                <a
                  href={project.report}
                  target={project.report === '#' ? undefined : '_blank'}
                  rel={project.report === '#' ? undefined : 'noopener noreferrer'}
                  onClick={handleReportClick}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-white text-[#18181b] border border-[#d6d3d1] hover:border-[#18181b] transition-colors"
                >
                  <FiFileText size={16} />
                  <span>{reportNote ? 'PDF / PPT Upload Pending' : 'Report / Slides'}</span>
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#1d4ed8] text-white hover:bg-[#1e40af] transition-colors"
                >
                  <FiExternalLink size={16} />
                  <span>Live Preview</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Native Lightbox Modal */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="lightbox-title"
        className="m-auto w-[min(94vw,1080px)] max-h-[90vh] rounded-2xl bg-white border border-[#e7e5e4] text-[#18181b] p-0 shadow-2xl"
      >
        {lightbox && (
          <div className="flex flex-col max-h-[90vh]">
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#e7e5e4]">
              <h1 id="lightbox-title" className="text-sm sm:text-base font-semibold truncate">
                {lightbox.title}{' '}
                <span className="font-mono text-xs text-[#71717a] ml-2">
                  ({lightbox.index + 1} / {lightbox.images.length})
                </span>
              </h1>
              <button
                type="button"
                autoFocus
                onClick={() => setLightbox(null)}
                aria-label="Close preview"
                className="p-2 rounded-lg bg-[#f4f3ef] hover:bg-[#e7e5e4] text-[#18181b] cursor-pointer"
              >
                <FiX size={18} />
              </button>
            </div>

            <div className="relative flex-1 min-h-[300px] sm:min-h-[480px] flex items-center justify-center p-4 bg-[#f4f3ef]">
              <img
                src={lightbox.images[lightbox.index]}
                alt={`${lightbox.title} slide ${lightbox.index + 1}`}
                className="max-h-[72vh] w-auto max-w-full rounded-lg object-contain bg-white shadow-sm"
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
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white hover:bg-[#f4f3ef] text-[#18181b] border border-[#e7e5e4] shadow-md cursor-pointer"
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
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white hover:bg-[#f4f3ef] text-[#18181b] border border-[#e7e5e4] shadow-md cursor-pointer"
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
