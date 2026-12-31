import { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { FiArrowDown, FiArrowUpRight, FiCpu, FiLayers, FiRadio, FiSun } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';

const HEADLINE_SEGMENTS = [
  { text: 'Data science, ', tone: 'main' },
  { text: 'Quantum technologies,', tone: 'sky' },
  { text: ' machine learning ', tone: 'main' },
  { text: '& ', tone: 'dim' },
  { text: 'SDE', tone: 'violet' },
];

const CHARS = HEADLINE_SEGMENTS.flatMap((seg) =>
  Array.from(seg.text).map((ch) => ({ ch, tone: seg.tone }))
);

const TONE_CLASS = {
  main: 'text-[var(--color-text-main)]',
  sky: 'text-[var(--accent-sky)]',
  violet: 'text-[var(--accent-violet)]',
  dim: 'text-[var(--color-text-muted)]',
};

const PILLARS = [
  {
    label: 'Data Science & ML',
    sub: 'NLP, vision & statistical modeling',
    Icon: FiCpu,
    color: 'text-[var(--accent-violet)]',
  },
  {
    label: 'Quantum Technologies',
    sub: 'RT, turbulence & QKD protocols',
    Icon: FiRadio,
    color: 'text-[var(--accent-sky)]',
  },
  {
    label: 'Green Energy',
    sub: '2 ACS submitted manuscripts',
    Icon: FiSun,
    color: 'text-[var(--accent-indigo)]',
  },
  {
    label: 'Software & IoT',
    sub: 'C++17, FastAPI, MySQL & CoAP',
    Icon: FiLayers,
    color: 'text-[var(--accent-rose)]',
  },
];

/**
 * Editorial home opener with zero-shift alphabet-by-alphabet typewriter headline,
 * subtle scroll-linked drift, and blue/violet/rose dark-mode accents (no green/yellow text).
 */
const HomeIntro = ({ onNavigate }) => {
  const { location, resumeLink } = portfolioData.personal;
  const prefersReduced = useReducedMotion();
  const [typedCount, setTypedCount] = useState(0);
  const displayCount = prefersReduced ? CHARS.length : typedCount;
  const { scrollY } = useScroll();
  const heroShift = useTransform(scrollY, [0, 520], [0, prefersReduced ? 0 : 28]);

  useEffect(() => {
    if (prefersReduced) return undefined;

    let i = 0;
    const timer = setInterval(() => {
      i += 1;
      setTypedCount(i);
      if (i >= CHARS.length) {
        clearInterval(timer);
      }
    }, 34);

    return () => clearInterval(timer);
  }, [prefersReduced]);

  const scrollToWork = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="intro" className="pt-4 pb-16 sm:pt-8 sm:pb-20 w-full min-w-0">
      <motion.div style={{ y: heroShift }} className="space-y-8">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="font-mono text-[0.8rem] uppercase tracking-[0.14em] text-[var(--accent-sky)]">
            {location}
          </span>
          <span aria-hidden="true" className="text-[var(--color-text-dim)]">·</span>
          <span className="font-mono text-[0.8rem] uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
            B.S. Physics · Final Year
          </span>
        </div>

        {/* Zero-CLS alphabet-by-alphabet typewriter headline */}
        <h1
          id="home-heading"
          tabIndex={-1}
          aria-label="Data Science, Quantum Technologies, Machine Learning & SDE"
          className="text-[clamp(2.25rem,1.45rem+3.5vw,4.05rem)] font-bold leading-[1.09] tracking-[-0.038em] max-w-5xl focus:outline-none"
        >
          {CHARS.map((item, idx) => {
            const visible = idx < displayCount;
            const showCaretAfter =
              (displayCount === 0 && idx === 0) ||
              (displayCount > 0 && idx === displayCount - 1);
            return (
              <span key={idx} aria-hidden="true" className="relative">
                {displayCount === 0 && idx === 0 && (
                  <span className="caret-blink inline-block align-baseline w-[0.065em] h-[0.78em] rounded-full bg-[var(--color-text-main)] dark:bg-[var(--accent-sky)] mr-[0.04em] translate-y-[0.04em]" />
                )}
                <span
                  className={`${TONE_CLASS[item.tone]} transition-opacity duration-75 ${
                    visible ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  {item.ch}
                </span>
                {showCaretAfter && displayCount > 0 && (
                  <span className="caret-blink inline-block align-baseline w-[0.065em] h-[0.78em] rounded-full bg-[var(--color-text-main)] dark:bg-[var(--accent-sky)] ml-[0.04em] -mr-[0.105em] translate-y-[0.04em]" />
                )}
              </span>
            );
          })}
        </h1>

        <p className="text-[1.15rem] sm:text-[1.28rem] text-[var(--color-text-muted)] max-w-[62ch] leading-[1.72]">
          Research simulations, applied machine learning pipelines, and full-stack software built from first principles.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={scrollToWork}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-[0.98rem] font-semibold bg-[var(--color-text-main)] text-[var(--color-bg)] hover:opacity-85 transition-opacity cursor-pointer"
          >
            <span>Selected work</span>
            <FiArrowDown size={16} />
          </button>

          <a
            href={resumeLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-[0.98rem] font-semibold border border-[var(--color-border-strong)] text-[var(--color-text-main)] hover:bg-[var(--color-surface-alt)] transition-colors"
          >
            <span>Resume</span>
            <FiArrowUpRight size={16} />
          </a>

          <button
            type="button"
            onClick={() => onNavigate && onNavigate('profile')}
            className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full text-[0.98rem] font-medium text-[var(--accent-sky)] hover:text-[var(--color-text-main)] transition-colors cursor-pointer"
          >
            <span>Full profile</span>
          </button>
        </div>

        {/* 4-pillar capability strip (sky, violet, indigo, rose — no green/yellow text) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 pt-7 border-t border-[var(--color-border)]">
          {PILLARS.map(({ label, sub, Icon, color }) => (
            <div
              key={label}
              className="panel-surface rounded-2xl p-5 flex flex-col gap-2.5 hover:border-[var(--color-border-strong)] hover:-translate-y-0.5 transition-all"
            >
              <Icon size={19} className={color} />
              <div>
                <p className="text-[1rem] font-semibold text-[var(--color-text-main)] leading-snug">
                  {label}
                </p>
                <p className="text-[0.92rem] text-[var(--color-text-muted)] mt-1 leading-snug">
                  {sub}
                </p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default HomeIntro;
