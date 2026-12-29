import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCalendar,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiBriefcase,
  FiBook,
} from 'react-icons/fi';
import { portfolioData, categoryMeta } from '../data/portfolioData';
import CategoryIcon from './CategoryIcon';
import {
  buildTimelineItems,
  groupTimelineByYear,
} from '../utils/timeline';

const getMeta = (category) =>
  categoryMeta[category] || {
    label: category,
    shortLabel: category,
    color: '#64748b',
    icon: 'layers',
  };

const CATEGORY_ORDER = [
  'data-science',
  'quantum',
  'green-energy',
  'research',
  'education',
  'software',
];

const Profile = ({ onSelectProject }) => {
  const { personal, projects, activities, experience, education, coursework } = portfolioData;

  const [categoryFilter, setCategoryFilter] = useState('all');

  const allTimelineItems = useMemo(
    () => buildTimelineItems(projects, activities),
    [projects, activities]
  );

  const availableCategories = useMemo(() => {
    const set = new Set(allTimelineItems.map((item) => item.category));
    return Array.from(set).sort((a, b) => {
      const idxA = CATEGORY_ORDER.indexOf(a);
      const idxB = CATEGORY_ORDER.indexOf(b);
      const rankA = idxA === -1 ? CATEGORY_ORDER.length : idxA;
      const rankB = idxB === -1 ? CATEGORY_ORDER.length : idxB;
      if (rankA !== rankB) return rankA - rankB;
      return a.localeCompare(b);
    });
  }, [allTimelineItems]);

  const filteredItems = useMemo(
    () =>
      allTimelineItems.filter((item) => {
        if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
        return true;
      }),
    [allTimelineItems, categoryFilter]
  );

  const groupedYears = useMemo(() => groupTimelineByYear(filteredItems), [filteredItems]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className="space-y-9"
    >
      {/* Profile Header Card */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            {/* <h1
              id="profile-heading"
              tabIndex={-1}
              className="text-3xl sm:text-[2.15rem] font-bold text-[var(--color-text-main)] leading-tight focus:outline-none"
            >
              Profile
            </h1> */}
            <p className="text-[13px] italic text-[var(--color-text-muted)] mt-1 leading-snug">
              {personal.tagline}
            </p>
          </div>

          <a
            href={personal.resumeLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-[var(--color-text-main)] text-[var(--color-bg)] hover:bg-[var(--color-accent)] hover:text-white transition-colors"
          >
            <span>Download Resume</span>
            <FiArrowUpRight size={15} />
          </a>
        </div>

        <div className="panel-surface rounded-2xl p-5 sm:p-7">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center">
            {/* Large, clearly visible profile portrait */}
            <div className="md:col-span-5 flex justify-center md:justify-start">
              <div className="w-full max-w-[320px] md:max-w-none aspect-[4/4.8] rounded-2xl overflow-hidden border border-[var(--color-border-strong)] bg-[var(--color-surface-alt)] shadow-sm">
                <img
                  src={personal.profilePic}
                  alt={personal.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            {/* Bio & Links */}
            <div className="md:col-span-7 min-w-0 space-y-3.5 text-center md:text-left">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5">
                <h2 className="text-2xl sm:text-[1.75rem] font-bold text-[var(--color-text-main)] leading-tight font-['Cambria',Georgia,serif]">
                  {personal.name}
                </h2>
                <span className="inline-flex items-center gap-1 text-xs sm:text-[13px] text-[var(--color-text-muted)] font-['Cambria',Georgia,serif]">
                  <FiMapPin size={13} />
                  <span>{personal.location}</span>
                </span>
              </div>

              <p className="text-sm sm:text-[15.5px] text-[var(--color-text-secondary)] leading-relaxed font-['Cambria',Georgia,serif]">
                {personal.about}
              </p>

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 pt-1">
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs sm:text-[13px] font-semibold bg-[var(--color-surface-alt)] hover:bg-[var(--color-surface-hover)] text-[var(--color-text-main)] border border-[var(--color-border)] transition-colors"
                >
                  <FiGithub size={14} />
                  <span>GitHub</span>
                </a>
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs sm:text-[13px] font-semibold bg-[var(--color-surface-alt)] hover:bg-[var(--color-surface-hover)] text-[var(--color-text-main)] border border-[var(--color-border)] transition-colors"
                >
                  <FiLinkedin size={14} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={`mailto:${personal.email}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs sm:text-[13px] font-semibold bg-[var(--color-surface-alt)] hover:bg-[var(--color-surface-hover)] text-[var(--color-text-main)] border border-[var(--color-border)] transition-colors"
                >
                  <FiMail size={14} />
                  <span className="truncate max-w-[230px] sm:max-w-none">{personal.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Timeline Graph Section */}
      <section aria-labelledby="timeline-graph-heading" className="space-y-5">
        <div>
          <h2
            id="timeline-graph-heading"
            className="text-2xl font-bold text-[var(--color-text-main)]"
          >
            Activities
          </h2>
          {/* <p className="text-sm text-[var(--color-text-muted)] mt-0.5">
            Every project, research role, and milestone ordered chronologically.
          </p> */}
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => setCategoryFilter('all')}
            className={`flex-none cursor-pointer px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${categoryFilter === 'all'
              ? 'bg-[var(--color-text-main)] text-[var(--color-bg)] border-transparent'
              : 'bg-[var(--color-surface-alt)] text-[var(--color-text-muted)] border-[var(--color-border)] hover:text-[var(--color-text-main)]'
              }`}
          >
            All Categories
          </button>
          {availableCategories.map((cat) => {
            const meta = getMeta(cat);
            const active = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`flex-none cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${active
                  ? 'bg-[var(--color-nav-active-bg)] text-[var(--color-nav-active-text)] border-[var(--color-border-strong)]'
                  : 'bg-[var(--color-surface-alt)] text-[var(--color-text-muted)] border-[var(--color-border)] hover:text-[var(--color-text-main)]'
                  }`}
              >
                <CategoryIcon iconKey={meta.icon} size={12} className="opacity-80" />
                <span>{meta.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Chronological Year-Grouped Feed */}
        {groupedYears.length === 0 ? (
          <div className="panel-surface rounded-2xl p-8 text-center text-sm text-[var(--color-text-muted)]">
            No timeline items match the selected filters.
          </div>
        ) : (
          <div className="space-y-6 pt-2">
            {groupedYears.map(({ year, entries }) => (
              <div key={year} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                <div className="md:col-span-2 md:sticky md:top-6 pt-1">
                  <span className="font-mono text-2xl font-bold text-[var(--color-text-main)]">
                    {year}
                  </span>
                  <p className="text-xs text-[var(--color-text-dim)] font-mono">
                    {entries.length} {entries.length === 1 ? 'entry' : 'entries'}
                  </p>
                </div>

                <div className="md:col-span-10 relative pl-6 border-l border-[var(--color-border-strong)] space-y-3">
                  {entries.map((entry) => {
                    const meta = getMeta(entry.category);
                    const isProject = Boolean(entry.projectId);
                    const Wrapper = isProject ? 'button' : 'div';
                    const wrapperProps = isProject
                      ? {
                        type: 'button',
                        onClick: () => onSelectProject(entry.projectId),
                      }
                      : {};

                    return (
                      <div key={entry.id} className="relative">
                        <span
                          aria-hidden="true"
                          style={{
                            backgroundColor: meta.color,
                            boxShadow: '0 0 0 4px var(--color-bg)',
                          }}
                          className="absolute -left-[29.5px] top-5 w-2.5 h-2.5 rounded-full"
                        />

                        <Wrapper
                          {...wrapperProps}
                          className={`w-full text-left panel-surface rounded-2xl p-4 transition-all ${isProject ? 'panel-surface-interactive cursor-pointer group' : ''
                            }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px]">
                              <span className="inline-flex items-center gap-1.5 font-medium text-[var(--color-text-muted)]">
                                <CategoryIcon iconKey={meta.icon} size={12} className="text-[var(--color-text-dim)]" />
                                <span>{isProject ? 'Project' : entry.subtitle}</span>
                              </span>
                              <span className="inline-flex items-center gap-1 font-mono text-[var(--color-text-dim)]">
                                <FiCalendar size={11} />
                                {entry.dateLabel}
                              </span>
                            </div>

                            {entry.metric && (
                              <span className="text-[11px] font-medium text-[var(--color-text-muted)]">
                                {entry.metric}
                              </span>
                            )}
                          </div>

                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0 space-y-1">
                              <h3
                                className={`text-[15.5px] font-bold font-[Georgia,Cambria,serif] text-[var(--color-text-main)] leading-snug ${isProject ? 'group-hover:text-[var(--color-accent)] transition-colors' : ''
                                  }`}
                              >
                                {entry.title}
                              </h3>
                              <p className="text-[13px] sm:text-[14px] font-[Georgia,Cambria,serif] text-[#2e1a47] dark:text-[#e2d9f3] leading-relaxed">
                                {entry.description}
                              </p>
                            </div>

                            {isProject && (
                              <FiArrowRight
                                size={15}
                                className="shrink-0 mt-1 text-[var(--color-text-dim)] group-hover:text-[var(--color-accent)] group-hover:translate-x-0.5 transition-all"
                              />
                            )}
                          </div>

                          {entry.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 mt-3 pt-2.5 border-t border-[var(--color-border)]">
                              {entry.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-[var(--color-surface-alt)] text-[var(--color-text-secondary)] border border-[var(--color-border)]"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </Wrapper>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Experience & Education */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-5 pt-4 border-t border-[var(--color-border)]">
        <div className="xl:col-span-6 panel-surface rounded-2xl p-5 space-y-4">
          <div className="flex items-center gap-2">
            <FiBriefcase size={16} className="text-[var(--color-text-muted)]" />
            <h2 className="text-lg font-bold text-[var(--color-text-main)]">Experience</h2>
          </div>

          <div className="space-y-3">
            {experience.map((exp) => (
              <div
                key={exp.id}
                className="rounded-xl bg-[var(--color-surface-alt)]/75 border border-[var(--color-border)] p-4 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-[var(--color-text-main)]">{exp.role}</h3>
                  <span className="font-mono text-xs text-amber-600 dark:text-amber-300">
                    {exp.duration}
                  </span>
                </div>
                <p className="text-xs font-medium text-[var(--color-text-muted)]">
                  {exp.company} · {exp.description}
                </p>
                <ul className="space-y-1 text-xs sm:text-sm text-[var(--color-text-secondary)] pt-1">
                  {exp.achievements.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-amber-500 mt-0.5">▸</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="xl:col-span-6 panel-surface rounded-2xl p-5 space-y-4">
          <div className="flex items-center gap-2">
            <FiBook size={16} className="text-[var(--color-text-muted)]" />
            <h2 className="text-lg font-bold text-[var(--color-text-main)]">Education</h2>
          </div>

          <div className="space-y-2.5">
            {education.map((edu) => (
              <div
                key={edu.id}
                className="rounded-xl bg-[var(--color-surface-alt)]/75 border border-[var(--color-border)] p-3.5 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-[var(--color-text-main)]">{edu.degree}</h3>
                  <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{edu.institution}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-mono text-xs text-[var(--color-text-secondary)]">
                    {edu.duration}
                  </p>
                  {edu.highlight && (
                    <p className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400 mt-0.5">
                      {edu.highlight}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {coursework?.length > 0 && (
            <div className="pt-1">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-dim)] mb-2">
                Relevant Coursework
              </p>
              <div className="flex flex-wrap gap-1.5">
                {coursework.map((course) => (
                  <span
                    key={course}
                    className="text-xs font-medium px-2.5 py-1 rounded-lg bg-[var(--color-surface-alt)] text-[var(--color-text-secondary)] border border-[var(--color-border)]"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </motion.div>
  );
};

export default Profile;
