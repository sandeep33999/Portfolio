import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ============================================================================
   1. EARTHQUAKE DETECTOR — Live Seismic Shockwave, Shaking Structure & Blynk
   ============================================================================ */
const EarthquakeVisual = ({ isHovered }) => {
  const [manualTrigger, setManualTrigger] = useState(false);
  const isShaking = isHovered || manualTrigger;

  return (
    <div className="w-full h-full p-5 sm:p-6 flex flex-col justify-between bg-[#fbfbf9] relative overflow-hidden">
      <div className="flex items-center justify-between gap-2 relative z-10">
        <div className="flex items-center gap-2">
          <span
            className={`h-2.5 w-2.5 rounded-full transition-colors duration-200 ${
              isShaking
                ? 'bg-rose-600 shadow-[0_0_12px_rgba(225,29,72,0.75)]'
                : 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]'
            }`}
          />
          <span className="font-mono text-xs uppercase tracking-wider font-semibold text-slate-700">
            {isShaking ? 'ALERT · TREMOR DETECTED' : 'NODEMCU · MONITORING'}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setManualTrigger((v) => !v)}
          className={`font-mono text-xs px-3 py-1.5 rounded-lg border cursor-pointer transition-all font-medium ${
            isShaking
              ? 'bg-rose-50 text-rose-700 border-rose-300'
              : 'bg-white hover:bg-slate-100 text-slate-800 border-slate-300 shadow-xs'
          }`}
        >
          {manualTrigger ? 'Reset Sensor' : 'Trigger Quake ⚡'}
        </button>
      </div>

      <div className="my-auto grid grid-cols-1 sm:grid-cols-12 gap-4 items-center py-4 relative z-10">
        <motion.div
          animate={
            isShaking
              ? {
                  x: [0, -6, 6, -4, 4, -2, 2, 0],
                  y: [0, 2, -2, 2, -1, 1, 0],
                }
              : { x: 0, y: 0 }
          }
          transition={
            isShaking
              ? { duration: 0.45, repeat: Infinity, repeatType: 'loop' }
              : { duration: 0.25 }
          }
          className="sm:col-span-7 relative h-52 rounded-xl bg-white border border-slate-200 shadow-sm overflow-hidden flex flex-col items-center justify-end p-4"
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-24 opacity-60"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(37,99,235,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(37,99,235,0.16) 1px, transparent 1px)',
              backgroundSize: '22px 14px',
              transform: 'perspective(260px) rotateX(55deg)',
              transformOrigin: 'bottom center',
            }}
          />

          {isShaking &&
            [0, 1, 2].map((wave) => (
              <motion.span
                key={wave}
                initial={{ scale: 0.2, opacity: 0.85 }}
                animate={{ scale: 3, opacity: 0 }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: wave * 0.48,
                  ease: 'easeOut',
                }}
                className="absolute bottom-8 w-24 h-12 rounded-full border-2 border-rose-500/75 pointer-events-none"
              />
            ))}

          <div className="relative z-10 flex items-end gap-5 mb-2">
            <motion.div
              animate={
                isShaking ? { rotate: [0, -3.5, 3.5, -2.5, 2.5, 0] } : { rotate: 0 }
              }
              transition={
                isShaking ? { duration: 0.36, repeat: Infinity } : { duration: 0.3 }
              }
              style={{ transformOrigin: 'bottom center' }}
              className="w-14 h-28 rounded-t-lg bg-slate-800 border border-slate-700 p-2 grid grid-cols-2 gap-1.5 shadow-md"
            >
              {Array.from({ length: 8 }).map((_, idx) => (
                <span
                  key={idx}
                  className={`rounded-[2px] transition-colors duration-200 ${
                    isShaking && idx % 3 === 0 ? 'bg-amber-400' : 'bg-sky-300/35'
                  }`}
                />
              ))}
            </motion.div>

            <div className="w-20 h-14 rounded-lg bg-slate-900 border border-blue-400/50 p-2 flex flex-col justify-between shadow-md">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] text-sky-300">ESP8266</span>
                <motion.span
                  animate={isShaking ? { opacity: [1, 0.2, 1] } : { opacity: 1 }}
                  transition={{ duration: 0.3, repeat: isShaking ? Infinity : 0 }}
                  className={`h-2 w-2 rounded-full ${isShaking ? 'bg-rose-500' : 'bg-emerald-400'}`}
                />
              </div>
              <div className="flex items-center justify-between gap-1">
                <span className="h-3.5 w-6 rounded-sm bg-slate-800 border border-white/15" />
                <span className="font-mono text-[9px] text-slate-200">
                  {isShaking ? 'HIGH' : 'IDLE'}
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="sm:col-span-5 h-52 rounded-xl bg-white border border-slate-200 shadow-sm p-3 flex flex-col items-center justify-center">
          <div className="w-full max-w-[160px] h-full rounded-2xl bg-slate-900 border-2 border-slate-700 p-2.5 flex flex-col justify-between shadow-lg">
            <div className="mx-auto w-10 h-1 rounded-full bg-slate-700" />
            <div className="my-auto space-y-2">
              <div className="flex items-center justify-between text-[10px] font-mono text-emerald-400">
                <span>Blynk IoT</span>
                <span>LIVE</span>
              </div>
              <AnimatePresence mode="wait">
                {isShaking ? (
                  <motion.div
                    key="alert"
                    initial={{ opacity: 0, y: -12, scale: 0.92 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                    className="p-2.5 rounded-lg bg-rose-500/20 border border-rose-400/60 text-left space-y-1"
                  >
                    <p className="font-mono text-[10px] font-bold text-rose-300">
                      ⚠ SEISMIC ALERT
                    </p>
                    <p className="text-[11px] leading-tight text-white">
                      Threshold exceeded on Sensor #01
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="calm"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="p-2.5 rounded-lg bg-emerald-500/15 border border-emerald-400/35 text-left space-y-1"
                  >
                    <p className="font-mono text-[10px] text-emerald-300">● SYSTEM STABLE</p>
                    <p className="text-[11px] leading-tight text-slate-300">
                      Zero abnormal vibration
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <div className="mx-auto w-12 h-1 rounded-full bg-slate-700" />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-600 font-mono border-t border-slate-200 pt-3 relative z-10">
        <span>Arduino + NodeMCU Wi-Fi</span>
        <span className={isShaking ? 'text-rose-600 font-semibold' : 'text-emerald-700'}>
          {isShaking ? 'Buzzer & Push Active' : 'Hover or Click to Test'}
        </span>
      </div>
    </div>
  );
};

/* ============================================================================
   2. SENTIMENT ANALYSIS — Interactive Flask NLP Console
   ============================================================================ */
const SENTIMENT_PRESETS = [
  {
    text: 'The SVM pipeline deployed cleanly with super responsive UI!',
    tokens: ['pipeline', 'deployed', 'cleanly', 'responsive'],
    verdict: 'Positive',
    conf: '80.4%',
    pill: 'bg-emerald-50 text-emerald-700 border-emerald-300',
  },
  {
    text: 'Validation accuracy stayed steady across standard benchmarks.',
    tokens: ['validation', 'steady', 'standard', 'benchmarks'],
    verdict: 'Neutral',
    conf: '76.2%',
    pill: 'bg-slate-100 text-slate-700 border-slate-300',
  },
  {
    text: 'High latency timeout caused repeated service interruptions.',
    tokens: ['latency', 'timeout', 'repeated', 'interruptions'],
    verdict: 'Negative',
    conf: '82.1%',
    pill: 'bg-rose-50 text-rose-700 border-rose-300',
  },
];

const SentimentVisual = ({ isHovered }) => {
  const [idx, setIdx] = useState(0);
  const active = SENTIMENT_PRESETS[idx];

  return (
    <div className="w-full h-full p-5 sm:p-6 flex flex-col justify-between bg-gradient-to-br from-slate-50 via-white to-blue-50/40">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs uppercase tracking-wider font-semibold text-blue-700">
          Flask NLP Console · TF-IDF + SVM
        </span>
        <div className="flex items-center gap-1.5">
          {SENTIMENT_PRESETS.map((p, i) => (
            <button
              key={p.verdict}
              type="button"
              onClick={() => setIdx(i)}
              className={`font-mono text-xs px-2.5 py-1 rounded-md border cursor-pointer transition-colors ${
                idx === i
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {p.verdict}
            </button>
          ))}
        </div>
      </div>

      <div className="my-auto space-y-4 py-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.verdict}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="p-5 rounded-xl bg-white border border-slate-200 shadow-xs space-y-3"
          >
            <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
              &ldquo;{active.text}&rdquo;
            </p>
            <div className="flex flex-wrap gap-2">
              {active.tokens.map((tok, tIdx) => (
                <motion.span
                  key={tok}
                  animate={isHovered ? { y: [0, -2, 0] } : { y: 0 }}
                  transition={{ duration: 0.5, delay: tIdx * 0.08 }}
                  className="font-mono text-xs px-2.5 py-1 rounded bg-blue-50 text-blue-700 border border-blue-200"
                >
                  {tok}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-white border border-slate-200 shadow-xs">
          <div>
            <p className="text-xs text-slate-500 font-medium">Predicted Sentiment</p>
            <p className="font-mono text-xs text-slate-700 mt-0.5">
              Linear Kernel · Tuned C=1.0 (+10%)
            </p>
          </div>
          <span className={`font-mono text-xs font-semibold px-3 py-1.5 rounded-lg border ${active.pill}`}>
            {active.verdict} · {active.conf}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-600 font-mono border-t border-slate-200 pt-3">
        <span>1,000+ inputs classified</span>
        <span className="text-emerald-700 font-medium">NLTK + TF-IDF Live</span>
      </div>
    </div>
  );
};

/* ============================================================================
   3. FRUIT & VEG CLASSIFICATION — Animated CNN Augmentation & Benchmarks
   ============================================================================ */
const VisionVisual = ({ isHovered }) => {
  const transforms = [
    { label: 'Rotate', effect: isHovered ? { rotate: 14 } : { rotate: 0 } },
    { label: 'Flip X', effect: isHovered ? { scaleX: -1 } : { scaleX: 1 } },
    { label: 'Zoom', effect: isHovered ? { scale: 1.15 } : { scale: 1 } },
    { label: 'Shear', effect: isHovered ? { skewX: -10 } : { skewX: 0 } },
  ];

  return (
    <div className="w-full h-full p-5 sm:p-6 flex flex-col justify-between bg-gradient-to-br from-slate-50 via-white to-blue-50/40">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-wider font-semibold text-blue-700">
          CNN + ResNet50 Pipeline
        </span>
        <span className="font-mono text-xs font-semibold text-emerald-700">98% Test Accuracy</span>
      </div>

      <div className="my-auto space-y-4 py-4">
        <div className="grid grid-cols-4 gap-3">
          {transforms.map((t) => (
            <div
              key={t.label}
              className="p-3 rounded-xl bg-white border border-slate-200 shadow-xs flex flex-col items-center gap-2 overflow-hidden"
            >
              <motion.div
                animate={t.effect}
                transition={{ duration: 0.6, repeat: isHovered ? Infinity : 0, repeatType: 'reverse' }}
                className="w-11 h-11 rounded-lg bg-gradient-to-tr from-blue-100 to-emerald-100 border border-blue-300 flex items-center justify-center font-mono text-xs font-semibold text-slate-800"
              >
                3×3
              </motion.div>
              <span className="font-mono text-[11px] text-slate-600">{t.label}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-3">
          {[
            { name: 'ANN / MLP', acc: '96%', sub: 'SGD Optimizer' },
            { name: 'Voting Ens.', acc: '97%', sub: 'KNN+RF+LR' },
            { name: 'Aug. CNN', acc: '98%', sub: 'ResNet50', highlight: true },
          ].map((m) => (
            <div
              key={m.name}
              className={`p-3.5 rounded-xl border ${
                m.highlight
                  ? 'bg-blue-50 border-blue-300 shadow-xs'
                  : 'bg-white border-slate-200 shadow-xs'
              }`}
            >
              <p className="font-mono text-lg font-bold text-slate-900">{m.acc}</p>
              <p className="text-xs font-semibold text-slate-800 mt-0.5">{m.name}</p>
              <p className="font-mono text-[11px] text-slate-500">{m.sub}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-600 font-mono border-t border-slate-200 pt-3">
        <span>TensorFlow · scikit-learn</span>
        <span className="text-blue-700 font-medium">Hover Stage to Preview Augs</span>
      </div>
    </div>
  );
};

/* ============================================================================
   4. STROKE PREDICTION — Interactive Clinical Factor Scorer
   ============================================================================ */
const StrokeVisual = ({ isHovered }) => {
  const [factors, setFactors] = useState({ age60: true, bp: false, glucose: true });
  const toggle = (k) => setFactors((prev) => ({ ...prev, [k]: !prev[k] }));
  const score =
    14 + (factors.age60 ? 28 : 0) + (factors.bp ? 24 : 0) + (factors.glucose ? 22 : 0);
  const angle = -80 + (score / 100) * 160;

  return (
    <div className="w-full h-full p-5 sm:p-6 flex flex-col justify-between bg-gradient-to-br from-slate-50 via-white to-blue-50/40">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-wider font-semibold text-blue-700">
          Interactive Risk Estimator
        </span>
        <span className="font-mono text-xs text-slate-500">Click Factors Below</span>
      </div>

      <div className="my-auto grid grid-cols-1 sm:grid-cols-12 gap-4 items-center py-4">
        <div className="sm:col-span-6 space-y-2.5">
          {[
            { key: 'age60', label: 'Age > 60 yrs' },
            { key: 'bp', label: 'Hypertension' },
            { key: 'glucose', label: 'High Glucose' },
          ].map((item) => {
            const on = factors[item.key];
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => toggle(item.key)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg border text-sm font-medium cursor-pointer transition-colors ${
                  on
                    ? 'bg-slate-900 border-slate-900 text-white'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs">{on ? 'ON' : 'OFF'}</span>
              </button>
            );
          })}
        </div>

        <div className="sm:col-span-6 p-4 rounded-xl bg-white border border-slate-200 shadow-xs flex flex-col items-center">
          <svg viewBox="0 0 140 84" className="w-full max-w-[200px] h-28">
            <path
              d="M 18 70 A 52 52 0 0 1 122 70"
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <path
              d="M 18 70 A 52 52 0 0 1 122 70"
              fill="none"
              stroke={score > 60 ? '#e11d48' : score > 35 ? '#d97706' : '#059669'}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray="164"
              strokeDashoffset={164 - (score / 100) * 164}
            />
            <motion.line
              x1="70"
              y1="70"
              x2="70"
              y2="28"
              stroke="#0f172a"
              strokeWidth="2.8"
              strokeLinecap="round"
              animate={{ rotate: isHovered ? angle + 4 : angle }}
              transition={{ type: 'spring', stiffness: 220, damping: 18 }}
              style={{ transformOrigin: '70px 70px' }}
            />
            <circle cx="70" cy="70" r="4.5" fill="#2563eb" />
          </svg>
          <p className="font-mono text-sm font-bold text-slate-900">{score}% Risk Index</p>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-600 font-mono border-t border-slate-200 pt-3">
        <span>Pandas · scikit-learn · TensorFlow</span>
        <span className="text-emerald-700 font-medium">Web UI Deployed</span>
      </div>
    </div>
  );
};

/* ============================================================================
   5. GHZ CORRELATIONS — Interactive 3-Party Quantum Circuit & Parity
   ============================================================================ */
const GhzVisual = ({ isHovered }) => {
  const [basis, setBasis] = useState('XXX');

  return (
    <div className="w-full h-full p-5 sm:p-6 flex flex-col justify-between bg-gradient-to-br from-cyan-50/50 via-white to-slate-50">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-wider font-semibold text-cyan-800">
          |GHZ⟩ = (|000⟩ + |111⟩) / √2
        </span>
        <button
          type="button"
          onClick={() => setBasis((b) => (b === 'XXX' ? 'XYY' : 'XXX'))}
          className="font-mono text-xs px-3 py-1 rounded-md bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 shadow-xs cursor-pointer transition-colors"
        >
          Measure: {basis} ↻
        </button>
      </div>

      <div className="my-auto grid grid-cols-1 sm:grid-cols-12 gap-4 items-center py-4">
        <div className="sm:col-span-7 rounded-xl bg-white border border-slate-200 shadow-xs p-4">
          <svg viewBox="0 0 180 86" className="w-full h-32">
            {[18, 43, 68].map((y, idx) => (
              <g key={y}>
                <text x="6" y={y + 3} fill="#475569" fontSize="9" fontFamily="monospace">
                  q{idx}
                </text>
                <line x1="24" y1={y} x2="170" y2={y} stroke="#cbd5e1" strokeWidth="1.5" />
              </g>
            ))}
            <rect x="42" y="8" width="20" height="20" rx="3" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.4" />
            <text x="52" y="21" textAnchor="middle" fill="#1e40af" fontSize="10" fontFamily="monospace">
              H
            </text>

            <line x1="92" y1="18" x2="92" y2="50" stroke="#0284c7" strokeWidth="1.6" />
            <circle cx="92" cy="18" r="3.5" fill="#0284c7" />
            <circle cx="92" cy="43" r="7" fill="none" stroke="#0284c7" strokeWidth="1.5" />

            <line x1="132" y1="43" x2="132" y2="75" stroke="#059669" strokeWidth="1.6" />
            <circle cx="132" cy="43" r="3.5" fill="#059669" />
            <circle cx="132" cy="68" r="7" fill="none" stroke="#059669" strokeWidth="1.5" />
          </svg>
        </div>

        <div className="sm:col-span-5 rounded-xl bg-white border border-slate-200 shadow-xs p-4 flex flex-col items-center">
          <svg viewBox="0 0 110 86" className="w-full max-w-[160px] h-28">
            <motion.polygon
              points="55,14 18,70 92,70"
              fill="rgba(37,99,235,0.08)"
              stroke="#2563eb"
              strokeWidth={isHovered ? '2.4' : '1.5'}
              animate={isHovered ? { opacity: [0.55, 1, 0.55] } : { opacity: 0.85 }}
              transition={{ duration: 1.4, repeat: Infinity }}
            />
            <circle cx="55" cy="14" r="8" fill="#0f172a" stroke="#2563eb" strokeWidth="1.5" />
            <circle cx="18" cy="70" r="8" fill="#0f172a" stroke="#0284c7" strokeWidth="1.5" />
            <circle cx="92" cy="70" r="8" fill="#0f172a" stroke="#059669" strokeWidth="1.5" />
            <text x="55" y="17" textAnchor="middle" fill="#fff" fontSize="8" fontFamily="monospace">A</text>
            <text x="18" y="73" textAnchor="middle" fill="#fff" fontSize="8" fontFamily="monospace">B</text>
            <text x="92" y="73" textAnchor="middle" fill="#fff" fontSize="8" fontFamily="monospace">C</text>
          </svg>
          <span className="font-mono text-xs font-semibold text-emerald-700">
            {basis === 'XXX' ? 'Parity = +1' : 'Parity = −1'}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-600 font-mono border-t border-slate-200 pt-3">
        <span>Qiskit · Quantum Secret Sharing</span>
        <span className="text-cyan-700 font-medium">Multipartite Entanglement</span>
      </div>
    </div>
  );
};

/* ============================================================================
   6. ACS SILICON PHOTOVOLTAICS — Animated Cascaded Heterostructure
   ============================================================================ */
const SiliconPvVisual = ({ isHovered }) => (
  <div className="w-full h-full p-5 sm:p-6 flex flex-col justify-between bg-gradient-to-br from-emerald-50/50 via-white to-slate-50">
    <div className="flex items-center justify-between">
      <span className="font-mono text-xs uppercase tracking-wider font-semibold text-emerald-700">
        ACS Manuscript · Silicon PV
      </span>
      <span className="font-mono text-xs text-slate-500">Submitted</span>
    </div>

    <div className="my-auto rounded-xl bg-white border border-emerald-200 shadow-xs p-5 space-y-3">
      <div className="flex items-center justify-between text-xs font-mono text-slate-600">
        <span>Cascaded Heterostructure Stack</span>
        <span className="text-emerald-700 font-semibold">Carrier Separation</span>
      </div>
      <svg viewBox="0 0 280 96" className="w-full h-36">
        {[52, 110, 168].map((x, idx) => (
          <motion.line
            key={x}
            x1={x - 16}
            y1="2"
            x2={x}
            y2="24"
            stroke="#d97706"
            strokeWidth="1.8"
            strokeDasharray="3 2"
            animate={isHovered ? { opacity: [0.35, 1, 0.35] } : { opacity: 0.75 }}
            transition={{ duration: 1.1, repeat: Infinity, delay: idx * 0.25 }}
          />
        ))}

        <rect x="14" y="24" width="252" height="16" rx="3" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1" />
        <rect x="14" y="42" width="252" height="22" rx="3" fill="#ecfdf5" stroke="#10b981" strokeWidth="1" />
        <rect x="14" y="66" width="252" height="18" rx="3" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1" />

        <text x="140" y="35" textAnchor="middle" fill="#1e40af" fontSize="8" fontFamily="monospace">Cascaded Hetero-Emitter</text>
        <text x="140" y="56" textAnchor="middle" fill="#065f46" fontSize="8" fontFamily="monospace">c-Si Absorber Layer</text>
        <text x="140" y="78" textAnchor="middle" fill="#92400e" fontSize="8" fontFamily="monospace">Passivated Back Contact</text>

        <motion.circle
          cx="82"
          r="3.5"
          fill="#059669"
          animate={isHovered ? { cy: [52, 26] } : { cy: 38 }}
          transition={isHovered ? { duration: 1.2, repeat: Infinity } : {}}
        />
        <motion.circle
          cx="198"
          r="3.5"
          fill="#d97706"
          animate={isHovered ? { cy: [52, 76] } : { cy: 62 }}
          transition={isHovered ? { duration: 1.2, repeat: Infinity } : {}}
        />
      </svg>
    </div>

    <div className="flex items-center justify-between text-xs text-slate-600 font-mono border-t border-slate-200 pt-3">
      <span>Gond, S. P.; Tailor, N. K.</span>
      <span className="text-emerald-700 font-medium">Clean Energy</span>
    </div>
  </div>
);

/* ============================================================================
   7. ACS DOUBLE-PEROVSKITE PV — Halide Lattice Bandgap Tuner
   ============================================================================ */
const PerovskitePvVisual = ({ isHovered }) => {
  const [halideIdx, setHalideIdx] = useState(1);
  const halides = [
    { name: 'Cl⁻', eg: '2.65 eV', border: 'border-blue-300', tint: 'bg-blue-50 text-blue-800' },
    { name: 'Br⁻', eg: '2.10 eV', border: 'border-emerald-300', tint: 'bg-emerald-50 text-emerald-800' },
    { name: 'I⁻', eg: '1.62 eV', border: 'border-amber-300', tint: 'bg-amber-50 text-amber-800' },
  ];
  const active = halides[halideIdx];

  return (
    <div className="w-full h-full p-5 sm:p-6 flex flex-col justify-between bg-gradient-to-br from-emerald-50/50 via-white to-slate-50">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs uppercase tracking-wider font-semibold text-emerald-700">
          ACS Manuscript · Pb-Free Perovskite
        </span>
        <div className="flex gap-1.5">
          {halides.map((h, i) => (
            <button
              key={h.name}
              type="button"
              onClick={() => setHalideIdx(i)}
              className={`font-mono text-xs px-2.5 py-1 rounded border cursor-pointer transition-colors ${
                halideIdx === i
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {h.name}
            </button>
          ))}
        </div>
      </div>

      <div className="my-auto rounded-xl bg-white border border-emerald-200 shadow-xs p-5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-slate-800">A₂B⁺B³⁺X₆ Octahedral Lattice</span>
          <span className="font-mono text-xs font-semibold text-emerald-700">Eg ≈ {active.eg}</span>
        </div>

        <div className="grid grid-cols-4 gap-2.5 py-1">
          {Array.from({ length: 8 }).map((_, idx) => (
            <motion.div
              key={idx}
              animate={isHovered ? { scale: [1, 1.07, 1] } : { scale: 1 }}
              transition={{ duration: 1.3, delay: idx * 0.08, repeat: isHovered ? Infinity : 0 }}
              className={`h-9 rounded-lg border flex items-center justify-center font-mono text-xs font-medium transition-colors ${
                idx % 2 === 0 ? active.tint : 'bg-slate-50 text-slate-700'
              } ${active.border}`}
            >
              {idx % 2 === 0 ? 'B³⁺X₆' : 'B⁺X₆'}
            </motion.div>
          ))}
        </div>

        <p className="text-xs text-slate-600">
          Select halide ions ({halides.map((h) => h.name).join(' / ')}) to inspect bandgap tuning &amp;
          interface energy alignment.
        </p>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-600 font-mono border-t border-slate-200 pt-3">
        <span>Sharma, S.; Gond, S. P.; Tailor, N. K.</span>
        <span className="text-emerald-700 font-medium">Submitted</span>
      </div>
    </div>
  );
};

export const ProjectVisualStage = ({ projectId, isHovered }) => {
  switch (projectId) {
    case 'earthquake-detector':
      return <EarthquakeVisual isHovered={isHovered} />;
    case 'sentiment-analysis':
      return <SentimentVisual isHovered={isHovered} />;
    case 'fruit-veg-classification':
      return <VisionVisual isHovered={isHovered} />;
    case 'stroke-prediction':
      return <StrokeVisual isHovered={isHovered} />;
    case 'ghz-secret-sharing':
      return <GhzVisual isHovered={isHovered} />;
    case 'acs-cascaded-silicon':
      return <SiliconPvVisual isHovered={isHovered} />;
    case 'acs-double-perovskite':
      return <PerovskitePvVisual isHovered={isHovered} />;
    default:
      return null;
  }
};
