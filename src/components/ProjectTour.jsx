import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiArrowLeft,
  FiArrowRight,
  FiShield,
  FiLock,
  FiKey,
  FiDatabase,
  FiCpu,
  FiGlobe,
  FiServer,
  FiCheckCircle,
  FiAlertTriangle,
  FiTrendingUp,
  FiLayers,
  FiEye,
  FiMaximize2,
  FiZap,
  FiCompass,
} from 'react-icons/fi';

// Palette strictly excludes green/light-green and yellow text (uses sky, indigo, violet, rose, slate)
const ARCH_ICON_MAP = {
  browser: { Icon: FiGlobe, color: 'text-[var(--accent-sky)]' },
  proxy: { Icon: FiShield, color: 'text-[var(--accent-indigo)]' },
  api: { Icon: FiServer, color: 'text-[var(--accent-violet)]' },
  cpp: { Icon: FiCpu, color: 'text-[var(--accent-rose)]' },
  db: { Icon: FiDatabase, color: 'text-[var(--accent-sky)]' },
  media: { Icon: FiLayers, color: 'text-[var(--accent-violet)]' },
};

const STOP_ICON_MAP = {
  store: { Icon: FiLayers, color: 'text-[var(--accent-sky)]' },
  checkout: { Icon: FiZap, color: 'text-[var(--accent-indigo)]' },
  admin: { Icon: FiTrendingUp, color: 'text-[var(--accent-violet)]' },
  ux: { Icon: FiEye, color: 'text-[var(--accent-rose)]' },
};

const METRIC_COLORS = [
  'text-[var(--accent-sky)]',
  'text-[var(--accent-violet)]',
  'text-[var(--accent-indigo)]',
  'text-[var(--accent-rose)]',
];

const SECURITY_COLORS = [
  'text-[var(--accent-sky)]',
  'text-[var(--accent-violet)]',
  'text-[var(--accent-indigo)]',
  'text-[var(--accent-rose)]',
  'text-[var(--accent-sky)]',
  'text-[var(--accent-violet)]',
];

const CRYPTO_COLORS = [
  'text-[var(--accent-rose)]',
  'text-[var(--accent-violet)]',
  'text-[var(--accent-indigo)]',
  'text-[var(--accent-sky)]',
];

const COLUMN_BAR_COLORS = [
  'bg-[var(--color-text-main)] dark:bg-sky-300',
  'bg-[var(--color-text-main)] dark:bg-indigo-300',
  'bg-[var(--color-text-main)] dark:bg-violet-300',
  'bg-[var(--color-text-main)] dark:bg-blue-300',
  'bg-[var(--color-text-main)] dark:bg-rose-300',
];

const parseThroughput = (str) => {
  const m = String(str).match(/[\d.]+/);
  return m ? parseFloat(m[0]) : 1;
};

/**
 * Guided, editorial dark-first project tour component.
 * No green/yellow text, unframed static labels, clean architecture cards,
 * log-scaled vertical load columns, and generous readable body typography.
 */
const ProjectTour = ({ tour, onZoom }) => {
  const [stopIdx, setStopIdx] = useState(0);
  const [secTab, setSecTab] = useState('security');

  if (!tour) return null;

  const stops = tour.galleryStops || [];
  const activeStop = stops[stopIdx] || stops[0];

  const handleOpenZoom = () => {
    if (!onZoom || !stops.length) return;
    const isDark = document.documentElement.classList.contains('dark');
    onZoom(
      stops.map((s) => (isDark ? s.imageDark : s.imageLight)),
      stopIdx,
      activeStop?.title || 'Project walkthrough',
      'contain'
    );
  };

  // Compute log10-proportional heights so 161.9 req/s down to ~3.3/s are all clearly scannable
  const benchmarks = tour.benchmarks || [];
  const maxLog = Math.max(...benchmarks.map((b) => Math.log10(parseThroughput(b.throughput) + 1)), 1);

  return (
    <div className="space-y-14 sm:space-y-16">
      {/* 01 · Interactive Guided Visual Tour */}
      {stops.length > 0 && (
        <section aria-label="Interactive product tour" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="font-mono text-[0.78rem] uppercase tracking-[0.16em] text-[var(--accent-sky)]">
                01 · Guided Walkthrough
              </p>
              <h2 className="text-[1.55rem] sm:text-[1.9rem] font-bold tracking-[-0.03em] text-[var(--color-text-main)]">
                Step inside the platform
              </h2>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setStopIdx((i) => (i - 1 + stops.length) % stops.length)}
                aria-label="Previous tour stop"
                className="w-10 h-10 rounded-full inline-flex items-center justify-center border border-[var(--color-border-strong)] bg-[var(--color-surface-alt)] text-[var(--color-text-main)] hover:bg-[var(--color-surface-hover)] transition-colors cursor-pointer"
              >
                <FiArrowLeft size={16} />
              </button>
              <span className="font-mono text-[0.84rem] text-[var(--color-text-muted)] min-w-[52px] text-center">
                0{stopIdx + 1} / 0{stops.length}
              </span>
              <button
                type="button"
                onClick={() => setStopIdx((i) => (i + 1) % stops.length)}
                aria-label="Next tour stop"
                className="w-10 h-10 rounded-full inline-flex items-center justify-center border border-[var(--color-border-strong)] bg-[var(--color-surface-alt)] text-[var(--color-text-main)] hover:bg-[var(--color-surface-hover)] transition-colors cursor-pointer"
              >
                <FiArrowRight size={16} />
              </button>
            </div>
          </div>

          <div role="tablist" aria-label="Tour stops" className="flex flex-wrap gap-2">
            {stops.map((stop, idx) => {
              const active = idx === stopIdx;
              return (
                <button
                  key={stop.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStopIdx(idx)}
                  className={`relative px-4 py-2.5 rounded-xl text-[0.95rem] font-medium transition-colors cursor-pointer flex items-center gap-2.5 border ${
                    active
                      ? 'bg-[var(--color-text-main)] text-[var(--color-bg)] border-[var(--color-text-main)]'
                      : 'bg-[var(--color-surface-alt)] text-[var(--color-text-muted)] border-[var(--color-border)] hover:text-[var(--color-text-main)] hover:border-[var(--color-border-strong)]'
                  }`}
                >
                  <span className="font-mono text-[0.76rem] opacity-65">0{idx + 1}</span>
                  <span>{stop.label}</span>
                </button>
              );
            })}
          </div>

          <div className="panel-surface rounded-2xl overflow-hidden grid grid-cols-1 xl:grid-cols-12">
            <div className="xl:col-span-8 relative flex items-center justify-center bg-white dark:bg-[#0c0d10] border-b xl:border-b-0 xl:border-r border-[var(--color-border)]">
              <div className="aspect-[16/10] w-full relative overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStop.id}
                    initial={{ opacity: 0.35, scale: 0.99 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full h-full flex items-center justify-center p-2 sm:p-4"
                  >
                    <img
                      src={activeStop.imageLight}
                      alt={`${activeStop.title} (light theme)`}
                      onClick={handleOpenZoom}
                      className="w-full h-full object-contain rounded-lg cursor-zoom-in dark:hidden"
                    />
                    <img
                      src={activeStop.imageDark}
                      alt={`${activeStop.title} (dark theme)`}
                      onClick={handleOpenZoom}
                      className="w-full h-full object-contain rounded-lg cursor-zoom-in hidden dark:block"
                    />
                  </motion.div>
                </AnimatePresence>

                <button
                  type="button"
                  onClick={handleOpenZoom}
                  aria-label="Inspect screenshot full size"
                  className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[0.82rem] font-medium bg-[var(--color-surface)]/92 text-[var(--color-text-main)] border border-[var(--color-border-strong)] backdrop-blur-md hover:bg-[var(--color-surface)] transition-colors cursor-pointer"
                >
                  <FiMaximize2 size={13} />
                  <span>Expand</span>
                </button>
              </div>
            </div>

            <div className="xl:col-span-4 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStop.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-4"
                >
                  <p className="font-mono text-[0.78rem] uppercase tracking-[0.14em] text-[var(--accent-sky)]">
                    Stop 0{stopIdx + 1} · {activeStop.tag}
                  </p>

                  <h3 className="text-[1.45rem] font-bold tracking-[-0.025em] text-[var(--color-text-main)] leading-snug">
                    {activeStop.title}
                  </h3>

                  <p className="text-[1.08rem] leading-[1.74] text-[var(--color-text-muted)]">
                    {activeStop.caption}
                  </p>

                  <ul className="space-y-3 pt-2">
                    {activeStop.callouts.map((point, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-[1.04rem] leading-[1.68] text-[var(--color-text-secondary)]"
                      >
                        <FiCheckCircle
                          size={17}
                          className="shrink-0 mt-1 text-[var(--accent-sky)]"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>

              {activeStop.note && (
                <p className="font-mono text-[0.84rem] leading-relaxed text-[var(--color-text-dim)] pt-4 border-t border-[var(--color-border)]">
                  {activeStop.note}
                </p>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 02 · Headline Metrics Strip */}
      {tour.metrics?.length > 0 && (
        <section aria-label="Measured platform metrics" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {tour.metrics.map((m, idx) => (
            <div key={m.label} className="panel-surface rounded-2xl p-5 sm:p-6 space-y-2">
              <p className={`font-mono text-[1.55rem] sm:text-[1.82rem] font-bold tracking-[-0.03em] leading-tight ${METRIC_COLORS[idx % METRIC_COLORS.length]}`}>
                {m.value}
              </p>
              <p className="text-[1.04rem] font-semibold text-[var(--color-text-main)]">
                {m.label}
              </p>
              <p className="text-[0.94rem] text-[var(--color-text-muted)] leading-snug">
                {m.detail}
              </p>
            </div>
          ))}
        </section>
      )}

      {/* 03 · Conceptual Architecture Flow (clean: no card counters, no bottom stack row) */}
      {tour.architecture?.length > 0 && (
        <section aria-label="System architecture flow" className="space-y-6">
          <div className="space-y-2">
            <p className="font-mono text-[0.78rem] uppercase tracking-[0.16em] text-[var(--accent-violet)]">
              02 · System Architecture
            </p>
            <h2 className="text-[1.55rem] sm:text-[1.9rem] font-bold tracking-[-0.03em] text-[var(--color-text-main)]">
              How every request travels through the stack
            </h2>
            <p className="text-[1.1rem] text-[var(--color-text-muted)] max-w-[68ch] leading-[1.76]">
              A hybrid design pairing zero-framework browser views with a compiled C++17 algorithmic engine and pooled relational persistence.
            </p>
          </div>

          <div className="panel-surface rounded-2xl p-5 sm:p-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {tour.architecture.map((node) => {
                const { Icon, color } = ARCH_ICON_MAP[node.icon] || ARCH_ICON_MAP.browser;
                return (
                  <div
                    key={node.title}
                    className="rounded-xl p-6 bg-[var(--color-surface-alt)] border border-[var(--color-border)] flex flex-col gap-3.5 hover:border-[var(--color-border-strong)] transition-colors"
                  >
                    <Icon size={22} className={color} />
                    <div className="space-y-2">
                      <h3 className="text-[1.14rem] font-semibold text-[var(--color-text-main)] leading-snug">
                        {node.title}
                      </h3>
                      <p className="text-[1.04rem] text-[var(--color-text-muted)] leading-[1.7]">
                        {node.summary}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 04 · Feature & Experience Chapters */}
      {tour.chapters?.length > 0 && (
        <section aria-label="Experience chapters" className="space-y-6">
          <div className="space-y-1.5">
            <p className="font-mono text-[0.78rem] uppercase tracking-[0.16em] text-[var(--accent-indigo)]">
              03 · Experience &amp; Capabilities
            </p>
            <h2 className="text-[1.55rem] sm:text-[1.9rem] font-bold tracking-[-0.03em] text-[var(--color-text-main)]">
              Built end-to-end for shoppers and operators
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {tour.chapters.map((chapter) => {
              const { Icon, color } = STOP_ICON_MAP[chapter.icon] || STOP_ICON_MAP.store;
              return (
                <div key={chapter.title} className="panel-surface rounded-2xl p-6 sm:p-8 space-y-4">
                  <div className="flex items-center gap-3.5">
                    <Icon size={23} className={`${color} shrink-0`} />
                    <div>
                      <p className={`font-mono text-[0.76rem] uppercase tracking-[0.12em] ${color}`}>
                        {chapter.eyebrow}
                      </p>
                      <h3 className="text-[1.3rem] font-bold text-[var(--color-text-main)] leading-snug">
                        {chapter.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-[1.08rem] text-[var(--color-text-muted)] leading-[1.74]">
                    {chapter.summary}
                  </p>

                  <ul className="space-y-3 pt-1">
                    {chapter.points.map((pt, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-[1.06rem] leading-[1.7] text-[var(--color-text-secondary)]"
                      >
                        <span className={`${color} mt-0.5 shrink-0`}>—</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 05 · Security, Authorization & Honest Cryptography */}
      {tour.trust && (
        <section aria-label="Security, authorization, and cryptography" className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="font-mono text-[0.78rem] uppercase tracking-[0.16em] text-[var(--accent-rose)]">
                04 · Trust &amp; Security Engineering
              </p>
              <h2 className="text-[1.55rem] sm:text-[1.9rem] font-bold tracking-[-0.03em] text-[var(--color-text-main)]">
                Defense-in-depth, with zero hand-waving
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Security views"
              className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[var(--color-surface-alt)] border border-[var(--color-border)] w-fit"
            >
              {[
                { id: 'security', label: 'Security', Icon: FiShield },
                { id: 'auth', label: 'Auth & Sessions', Icon: FiKey },
                { id: 'crypto', label: 'Crypto & Privacy', Icon: FiLock },
              ].map(({ id, label, Icon }) => {
                const active = secTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSecTab(id)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-[0.94rem] font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[var(--color-text-main)] text-[var(--color-bg)]'
                        : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-main)]'
                    }`}
                  >
                    <Icon size={15} />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="panel-surface rounded-2xl p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {secTab === 'security' && (
                <motion.div
                  key="security"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
                >
                  {tour.trust.security.map((item, idx) => (
                    <div
                      key={item.title}
                      className="rounded-xl p-6 bg-[var(--color-surface-alt)] border border-[var(--color-border)] space-y-2.5"
                    >
                      <h3 className={`text-[1.12rem] font-semibold ${SECURITY_COLORS[idx % SECURITY_COLORS.length]}`}>
                        {item.title}
                      </h3>
                      <p className="text-[1.02rem] leading-[1.7] text-[var(--color-text-muted)]">
                        {item.detail}
                      </p>
                      <p className="font-mono text-[0.82rem] text-[var(--color-text-secondary)] pt-1">
                        {item.method}
                      </p>
                    </div>
                  ))}
                </motion.div>
              )}

              {secTab === 'auth' && (
                <motion.div
                  key="auth"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-5"
                >
                  {tour.trust.authAndSessions.map((item, idx) => (
                    <div
                      key={item.title}
                      className="rounded-xl p-6 bg-[var(--color-surface-alt)] border border-[var(--color-border)] space-y-2.5"
                    >
                      <h3 className={`text-[1.14rem] font-semibold ${SECURITY_COLORS[idx % SECURITY_COLORS.length]}`}>
                        {item.title}
                      </h3>
                      <p className="text-[1.04rem] leading-[1.72] text-[var(--color-text-muted)]">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </motion.div>
              )}

              {secTab === 'crypto' && (
                <motion.div
                  key="crypto"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {tour.trust.cryptoTruth.map((row, idx) => (
                      <div
                        key={row.layer}
                        className="rounded-xl p-6 bg-[var(--color-surface-alt)] border border-[var(--color-border)] space-y-2.5"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5">
                          <h3 className="text-[1.14rem] font-semibold text-[var(--color-text-main)]">
                            {row.layer}
                          </h3>
                          <span className={`font-mono text-[0.84rem] font-medium ${CRYPTO_COLORS[idx % CRYPTO_COLORS.length]}`}>
                            {row.kind}
                          </span>
                        </div>
                        <p className="text-[1.04rem] leading-[1.72] text-[var(--color-text-muted)]">
                          {row.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="pt-5 border-t border-[var(--color-border)] space-y-3.5">
                    <h3 className="text-[1.14rem] font-semibold text-[var(--accent-sky)]">
                      Leak &amp; privacy protections
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {tour.trust.privacyGuards.map((guard, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2.5 text-[1.04rem] leading-[1.68] text-[var(--color-text-secondary)]"
                        >
                          <FiCheckCircle
                            size={17}
                            className="shrink-0 mt-1 text-[var(--accent-sky)]"
                          />
                          <span>{guard}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      )}

      {/* 06 · Redesigned Live Load & Capacity Profile (Vertical Log-Scaled Columns + Latency Readout) */}
      {benchmarks.length > 0 && (
        <section aria-label="Live load and capacity benchmarks" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-2">
              <p className="font-mono text-[0.78rem] uppercase tracking-[0.16em] text-[var(--accent-sky)]">
                05 · Live Load &amp; Capacity Report
              </p>
              <h2 className="text-[1.55rem] sm:text-[1.9rem] font-bold tracking-[-0.03em] text-[var(--color-text-main)]">
                Measured throughput on a single production worker
              </h2>
              <p className="text-[1.06rem] text-[var(--color-text-muted)] max-w-[72ch] leading-[1.72]">
                {tour.benchmarkMeta}
              </p>
            </div>
            <span className="font-mono text-[0.76rem] text-[var(--color-text-dim)] shrink-0">
              Bar height: log₁₀(req/s + 1)
            </span>
          </div>

          <div className="panel-surface rounded-2xl p-6 sm:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {benchmarks.map((b, idx) => {
                const rawVal = parseThroughput(b.throughput);
                const heightPct = Math.max(18, Math.round((Math.log10(rawVal + 1) / maxLog) * 100));
                return (
                  <div
                    key={b.label}
                    className="rounded-xl p-5 bg-[var(--color-surface-alt)] border border-[var(--color-border)] flex flex-col gap-4"
                  >
                    {/* Vertical bar visual */}
                    <div className="h-36 w-full flex items-end justify-center pt-2 border-b border-[var(--color-border)] pb-0">
                      <motion.div
                        initial={{ scaleY: 0.2 }}
                        animate={{ scaleY: 1 }}
                        transition={{ duration: 0.65, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                        style={{ height: `${heightPct}%`, transformOrigin: 'bottom center' }}
                        className={`w-12 sm:w-14 rounded-t-lg opacity-90 ${COLUMN_BAR_COLORS[idx % COLUMN_BAR_COLORS.length]}`}
                      />
                    </div>

                    {/* Exact throughput readout */}
                    <div className="space-y-1">
                      <p className={`font-mono text-[1.28rem] font-bold tracking-[-0.02em] ${METRIC_COLORS[idx % METRIC_COLORS.length]}`}>
                        {b.throughput}
                      </p>
                      <p className="text-[1rem] font-semibold text-[var(--color-text-main)] leading-snug">
                        {b.label}
                      </p>
                      <p className="font-mono text-[0.76rem] text-[var(--color-text-dim)]">
                        {b.context}
                      </p>
                    </div>

                    {/* Clean single-line latency metrics */}
                    <div className="mt-auto pt-3 border-t border-[var(--color-border)] space-y-1 font-mono text-[0.82rem]">
                      <div className="flex items-center justify-between gap-2 whitespace-nowrap">
                        <span className="text-[var(--color-text-dim)]">p50</span>
                        <span className="text-[var(--color-text-secondary)]">{b.p50}</span>
                      </div>
                      <div className="flex items-center justify-between gap-2 whitespace-nowrap">
                        <span className="text-[var(--color-text-dim)]">{b.p95 ? 'p95' : 'type'}</span>
                        <span className="text-[var(--color-text-muted)]">{b.p95 || 'CPU-bound'}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 07 · Limitations, Scalability & Future Scope */}
      {(tour.limitations || tour.scalability || tour.futureScope) && (
        <section aria-label="Limitations, scalability, and future scope" className="space-y-6">
          <div className="space-y-1.5">
            <p className="font-mono text-[0.78rem] uppercase tracking-[0.16em] text-[var(--accent-rose)]">
              06 · Trade-offs &amp; What&apos;s Next
            </p>
            <h2 className="text-[1.55rem] sm:text-[1.9rem] font-bold tracking-[-0.03em] text-[var(--color-text-main)]">
              Honest limits and the path to higher scale
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {tour.limitations && (
              <div className="panel-surface rounded-2xl p-6 sm:p-7 space-y-4">
                <div className="flex items-center gap-2.5">
                  <FiAlertTriangle size={19} className="text-[var(--accent-rose)]" />
                  <h3 className="text-[1.2rem] font-bold text-[var(--accent-rose)]">
                    Current Limitations
                  </h3>
                </div>
                <ul className="space-y-3 text-[1.04rem] leading-[1.7] text-[var(--color-text-muted)]">
                  {tour.limitations.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="text-[var(--accent-rose)] mt-0.5 shrink-0">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {tour.scalability && (
              <div className="panel-surface rounded-2xl p-6 sm:p-7 space-y-4">
                <div className="flex items-center gap-2.5">
                  <FiTrendingUp size={19} className="text-[var(--accent-sky)]" />
                  <h3 className="text-[1.2rem] font-bold text-[var(--accent-sky)]">
                    Scalability Roadmap
                  </h3>
                </div>
                <ul className="space-y-3 text-[1.04rem] leading-[1.7] text-[var(--color-text-muted)]">
                  {tour.scalability.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-mono text-[0.84rem] text-[var(--accent-sky)] mt-0.5 shrink-0">
                        {idx + 1}.
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {tour.futureScope && (
              <div className="panel-surface rounded-2xl p-6 sm:p-7 space-y-4">
                <div className="flex items-center gap-2.5">
                  <FiCompass size={19} className="text-[var(--accent-violet)]" />
                  <h3 className="text-[1.2rem] font-bold text-[var(--accent-violet)]">
                    Future Scope
                  </h3>
                </div>
                <ul className="space-y-3 text-[1.04rem] leading-[1.7] text-[var(--color-text-muted)]">
                  {tour.futureScope.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="text-[var(--accent-violet)] mt-0.5 shrink-0">→</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProjectTour;
