import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ============================================================================
   1. EARTHQUAKE DETECTOR — Realistic Triaxial Seismograph & CoAP IoT Monitor
   ============================================================================ */
const SEISMIC_PRESETS = [
  { id: 'ambient', label: 'Ambient', pga: 0.04, pAmp: 0.02, sAmp: 0.03, triggered: false, coapBytes: 42, status: 'IDLE · CON HEARTBEAT' },
  { id: 'minor', label: 'Minor', pga: 0.18, pAmp: 0.08, sAmp: 0.18, triggered: false, coapBytes: 58, status: 'OBSERVE · ADVISORY' },
  { id: 'moderate', label: 'Moderate', pga: 0.38, pAmp: 0.16, sAmp: 0.38, triggered: true, coapBytes: 64, status: 'ALERT · THRESHOLD EXCEEDED' },
  { id: 'strong', label: 'Strong', pga: 0.72, pAmp: 0.28, sAmp: 0.72, triggered: true, coapBytes: 68, status: 'CRITICAL · BLYNK PUSH SENT' },
];

const TELEMETRY_NODES = [
  { id: 'sensor', title: 'Accelerometer', sub: 'MEMS Triaxial X / Y / Z', meta: '100 Hz · ±2g' },
  { id: 'mcu', title: 'NodeMCU', sub: 'ESP8266 Edge Filter', meta: 'Threshold 0.25g' },
  { id: 'coap', title: 'CoAP Transport', sub: 'UDP Port 5683 Payload', meta: 'Compact CON/NON' },
  { id: 'blynk', title: 'Blynk IoT App', sub: 'Mobile Telemetry Alert', meta: 'Real-time Event' },
];

const EarthquakeVisual = ({ isHovered }) => {
  const [presetId, setPresetId] = useState('moderate');
  const canvasRef = useRef(null);
  const preset = SEISMIC_PRESETS.find((p) => p.id === presetId) || SEISMIC_PRESETS[2];
  const isAlert = preset.triggered || isHovered && preset.id === 'minor';

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let rafId = null;
    let phase = 0;

    const sampleWave = (t, ampP, ampS, seed) => {
      // Realistic repeating 10s seismic window: baseline noise -> P-wave -> S-wave -> coda decay
      const u = ((t % 10) + 10) % 10;
      const noise =
        0.012 * Math.sin(u * 29 + seed) +
        0.008 * Math.cos(u * 53 + seed * 1.7) +
        0.005 * Math.sin(u * 87 + seed * 0.6);

      // P-wave onset around u = 2.6s (higher frequency, smaller amplitude)
      const pDt = u - 2.6;
      const pEnv = pDt > 0 ? Math.exp(-pDt * 1.8) * Math.min(1, pDt / 0.18) : 0;
      const pWave = ampP * pEnv * Math.sin(pDt * 34 + seed);

      // S-wave arrival around u = 4.0s (lower frequency, dominant shear amplitude)
      const sDt = u - 4.0;
      const sEnv = sDt > 0 ? Math.exp(-sDt * 0.72) * Math.min(1, sDt / 0.22) : 0;
      const sWave =
        ampS * sEnv * (0.72 * Math.sin(sDt * 19 + seed * 0.8) + 0.28 * Math.sin(sDt * 31 + seed));

      return noise + pWave + sWave;
    };

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(300, Math.round(rect.width));
      const h = Math.max(150, Math.round(rect.height));
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Background
      ctx.fillStyle = '#090b0f';
      ctx.fillRect(0, 0, w, h);

      const padL = 44;
      const padR = 14;
      const padT = 18;
      const padB = 26;
      const plotW = w - padL - padR;
      const plotH = h - padT - padB;
      const maxG = 0.85;

      // Subtle calibration grid
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 1;
      for (let i = 0; i <= 10; i += 1) {
        const x = padL + (plotW * i) / 10;
        ctx.beginPath();
        ctx.moveTo(x, padT);
        ctx.lineTo(x, padT + plotH);
        ctx.stroke();
      }
      for (let j = 0; j <= 4; j += 1) {
        const y = padT + (plotH * j) / 4;
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(padL + plotW, y);
        ctx.stroke();
      }

      // Y-axis ticks (g)
      ctx.fillStyle = '#7c808f';
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ['+0.8g', '+0.4g', '0.0g', '-0.4g', '-0.8g'].forEach((lbl, idx) => {
        ctx.fillText(lbl, padL - 7, padT + (plotH * idx) / 4 + 3);
      });

      // X-axis time ticks
      ctx.textAlign = 'center';
      ['-10s', '-8s', '-6s', '-4s', '-2s', '0s'].forEach((lbl, idx) => {
        const x = padL + (plotW * idx) / 5;
        ctx.fillText(lbl, x, h - 8);
      });

      // Alert threshold lines (±0.25g)
      const thOffset = (0.25 / maxG) * (plotH / 2);
      const midY = padT + plotH / 2;
      ctx.save();
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = isAlert ? 'rgba(248,113,113,0.72)' : 'rgba(248,113,113,0.34)';
      ctx.lineWidth = 1.1;
      [midY - thOffset, midY + thOffset].forEach((y) => {
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(padL + plotW, y);
        ctx.stroke();
      });
      ctx.restore();

      ctx.fillStyle = isAlert ? '#f87171' : 'rgba(248,113,113,0.65)';
      ctx.textAlign = 'left';
      ctx.fillText('TRIGGER 0.25g', padL + 6, midY - thOffset - 5);

      // Draw 3 triaxial channels (Z subtle, Y silver, X crisp highlight)
      const channels = [
        { seed: 2.1, scale: 0.45, color: 'rgba(148,163,184,0.38)', lw: 1.1 },
        { seed: 4.4, scale: 0.68, color: 'rgba(212,212,216,0.58)', lw: 1.25 },
        { seed: 0.0, scale: 1.0, color: isAlert ? '#fb7185' : '#e4e4e7', lw: 1.8 },
      ];

      channels.forEach((ch) => {
        ctx.beginPath();
        ctx.strokeStyle = ch.color;
        ctx.lineWidth = ch.lw;
        const steps = 260;
        for (let s = 0; s <= steps; s += 1) {
          const frac = s / steps;
          const x = padL + frac * plotW;
          const t = frac * 10 + phase;
          const val = sampleWave(t, preset.pAmp * ch.scale, preset.sAmp * ch.scale, ch.seed);
          const y = midY - Math.max(-maxG, Math.min(maxG, val)) * (plotH / (2 * maxG));
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });

      // Phase onset annotations (fixed reference markers inside the scrolling frame)
      const pX = padL + ((((2.6 - phase) % 10) + 10) % 10) / 10 * plotW;
      const sX = padL + ((((4.0 - phase) % 10) + 10) % 10) / 10 * plotW;
      if (preset.sAmp >= 0.15) {
        [
          { x: pX, label: 'P-WAVE', color: '#94a3b8' },
          { x: sX, label: 'S-WAVE', color: isAlert ? '#fb7185' : '#d4d4d8' },
        ].forEach((mark) => {
          if (mark.x > padL + 18 && mark.x < padL + plotW - 22) {
            ctx.fillStyle = mark.color;
            ctx.textAlign = 'center';
            ctx.fillText(mark.label, mark.x, padT + 10);
          }
        });
      }

      if (!prefersReduced) {
        phase += 0.018;
        rafId = requestAnimationFrame(draw);
      }
    };

    // Start showing wave burst clearly in initial static frame (phase = 0 puts P at 2.6s, S at 4.0s)
    draw();
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [preset, isAlert]);

  return (
    <div className="w-full h-full p-5 sm:p-7 flex flex-col justify-between gap-5 bg-[#090b0f] text-zinc-100">
      {/* Top Instrument Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <span
            className={`h-2.5 w-2.5 rounded-full shrink-0 ${
              isAlert
                ? 'bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.8)]'
                : 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]'
            }`}
          />
          <div className="min-w-0">
            <p className="font-mono text-[0.75rem] uppercase tracking-[0.12em] font-semibold text-zinc-100 truncate">
              {preset.status}
            </p>
            <p className="font-mono text-[0.7rem] text-zinc-400">
              Triaxial MEMS Accelerometer · PGA {preset.pga.toFixed(2)}g · CoAP {preset.coapBytes}B UDP
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Seismic intensity profile">
          {SEISMIC_PRESETS.map((p) => {
            const active = p.id === presetId;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setPresetId(p.id)}
                className={`font-mono text-[0.74rem] px-3 py-1.5 rounded-lg border cursor-pointer transition-colors ${
                  active
                    ? p.triggered
                      ? 'bg-rose-500/20 text-rose-200 border-rose-400/50'
                      : 'bg-zinc-100 text-zinc-950 border-zinc-100'
                    : 'bg-white/[0.04] text-zinc-300 border-white/12 hover:bg-white/[0.09]'
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Calibrated Triaxial Seismograph Canvas */}
      <div className="w-full rounded-xl border border-white/10 bg-[#07080c] overflow-hidden">
        <div className="px-4 py-2 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-[0.7rem] font-mono text-zinc-400">
          <span>ACCELERATION TIME-SERIES (X / Y / Z AXES)</span>
          <span className="text-zinc-300">
            Peak: <strong className={isAlert ? 'text-rose-300' : 'text-zinc-100'}>{preset.pga.toFixed(2)}g</strong> ({(preset.pga * 9.81).toFixed(2)} m/s²)
          </span>
        </div>
        <canvas
          ref={canvasRef}
          aria-label="Real-time triaxial accelerometer seismograph waveform"
          className="block w-full h-[200px] sm:h-[220px]"
        />
      </div>

      {/* Realistic 4-Stage Hardware → CoAP → Blynk Pipeline */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {TELEMETRY_NODES.map((node, idx) => {
          const active = isAlert && (idx === 2 || idx === 3);
          return (
            <div
              key={node.id}
              className={`rounded-xl p-3.5 border transition-colors ${
                active
                  ? 'bg-rose-500/10 border-rose-400/35'
                  : 'bg-white/[0.03] border-white/10'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="font-mono text-[0.68rem] text-zinc-500">0{idx + 1}</span>
                <span
                  className={`font-mono text-[0.66rem] px-1.5 py-0.5 rounded border ${
                    active
                      ? 'text-rose-200 border-rose-400/40 bg-rose-500/15'
                      : 'text-zinc-400 border-white/10'
                  }`}
                >
                  {active ? 'TX' : 'OK'}
                </span>
              </div>
              <p className="text-[0.88rem] font-semibold text-zinc-100 leading-snug">
                {node.title}
              </p>
              <p className="text-[0.74rem] text-zinc-400 leading-snug mt-0.5">{node.sub}</p>
              <p className="font-mono text-[0.68rem] text-zinc-500 mt-2 pt-2 border-t border-white/[0.07]">
                {node.meta}
              </p>
            </div>
          );
        })}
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
    pill: 'bg-emerald-500/15 text-sky-300 border-emerald-400/35',
  },
  {
    text: 'Validation accuracy stayed steady across standard benchmarks.',
    tokens: ['validation', 'steady', 'standard', 'benchmarks'],
    verdict: 'Neutral',
    conf: '76.2%',
    pill: 'bg-white/[0.08] text-zinc-200 border-white/15',
  },
  {
    text: 'High latency timeout caused repeated service interruptions.',
    tokens: ['latency', 'timeout', 'repeated', 'interruptions'],
    verdict: 'Negative',
    conf: '82.1%',
    pill: 'bg-rose-500/15 text-rose-300 border-rose-400/35',
  },
];

const SentimentVisual = ({ isHovered }) => {
  const [idx, setIdx] = useState(0);
  const active = SENTIMENT_PRESETS[idx];

  return (
    <div className="w-full h-full p-5 sm:p-6 flex flex-col justify-between bg-gradient-to-br from-[#0f111b] via-[#0d0e15] to-[#0d1522]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs uppercase tracking-wider font-semibold text-blue-400">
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
                  ? 'bg-zinc-100 text-zinc-950 border-white'
                  : 'bg-white/[0.05] text-zinc-300 border-white/10 hover:bg-white/10'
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
            className="p-5 rounded-xl bg-[#151723] border border-white/10 space-y-3"
          >
            <p className="text-sm sm:text-base text-zinc-100 leading-relaxed">
              &ldquo;{active.text}&rdquo;
            </p>
            <div className="flex flex-wrap gap-2">
              {active.tokens.map((tok, tIdx) => (
                <motion.span
                  key={tok}
                  animate={isHovered ? { y: [0, -2, 0] } : { y: 0 }}
                  transition={{ duration: 0.5, delay: tIdx * 0.08 }}
                  className="font-mono text-xs px-2.5 py-1 rounded bg-blue-500/15 text-blue-300 border border-blue-400/30"
                >
                  {tok}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-[#151723] border border-white/10">
          <div>
            <p className="text-xs text-zinc-400 font-medium">Predicted Sentiment</p>
            <p className="font-mono text-xs text-zinc-200 mt-0.5">
              Linear Kernel · Tuned C=1.0 (+10%)
            </p>
          </div>
          <span className={`font-mono text-xs font-semibold px-3 py-1.5 rounded-lg border ${active.pill}`}>
            {active.verdict} · {active.conf}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-zinc-400 font-mono border-t border-white/[0.08] pt-3">
        <span>1,000+ inputs classified</span>
        <span className="text-sky-300 font-medium">NLTK + TF-IDF Live</span>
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
    <div className="w-full h-full p-5 sm:p-6 flex flex-col justify-between bg-gradient-to-br from-[#0f111b] via-[#0d0e15] to-[#0d1522]">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-wider font-semibold text-blue-400">
          CNN + ResNet50 Pipeline
        </span>
        <span className="font-mono text-xs font-semibold text-sky-300">98% Test Accuracy</span>
      </div>

      <div className="my-auto space-y-4 py-4">
        <div className="grid grid-cols-4 gap-3">
          {transforms.map((t) => (
            <div
              key={t.label}
              className="p-3 rounded-xl bg-[#151723] border border-white/10 flex flex-col items-center gap-2 overflow-hidden"
            >
              <motion.div
                animate={t.effect}
                transition={{ duration: 0.6, repeat: isHovered ? Infinity : 0, repeatType: 'reverse' }}
                className="w-11 h-11 rounded-lg bg-gradient-to-tr from-blue-500/25 to-emerald-500/25 border border-blue-400/40 flex items-center justify-center font-mono text-xs font-semibold text-zinc-100"
              >
                3×3
              </motion.div>
              <span className="font-mono text-[11px] text-zinc-400">{t.label}</span>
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
                  ? 'bg-blue-500/12 border-blue-400/40'
                  : 'bg-[#151723] border-white/10'
              }`}
            >
              <p className="font-mono text-lg font-bold text-zinc-50">{m.acc}</p>
              <p className="text-xs font-semibold text-zinc-200 mt-0.5">{m.name}</p>
              <p className="font-mono text-[11px] text-zinc-400">{m.sub}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-zinc-400 font-mono border-t border-white/[0.08] pt-3">
        <span>TensorFlow · scikit-learn</span>
        <span className="text-blue-400 font-medium">Hover Stage to Preview Augs</span>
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
    <div className="w-full h-full p-5 sm:p-6 flex flex-col justify-between bg-gradient-to-br from-[#0f111b] via-[#0d0e15] to-[#0d1522]">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-wider font-semibold text-blue-400">
          Interactive Risk Estimator
        </span>
        <span className="font-mono text-xs text-zinc-400">Click Factors Below</span>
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
                    ? 'bg-blue-500/20 border-blue-400/50 text-zinc-50'
                    : 'bg-[#151723] border-white/10 text-zinc-300 hover:bg-white/[0.07]'
                }`}
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs">{on ? 'ON' : 'OFF'}</span>
              </button>
            );
          })}
        </div>

        <div className="sm:col-span-6 p-4 rounded-xl bg-[#151723] border border-white/10 flex flex-col items-center">
          <svg viewBox="0 0 140 84" className="w-full max-w-[200px] h-28">
            <path
              d="M 18 70 A 52 52 0 0 1 122 70"
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <path
              d="M 18 70 A 52 52 0 0 1 122 70"
              fill="none"
              stroke={score > 60 ? '#fb7185' : score > 35 ? '#fbbf24' : '#34d399'}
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
              stroke="#f4f4f5"
              strokeWidth="2.8"
              strokeLinecap="round"
              animate={{ rotate: isHovered ? angle + 4 : angle }}
              transition={{ type: 'spring', stiffness: 220, damping: 18 }}
              style={{ transformOrigin: '70px 70px' }}
            />
            <circle cx="70" cy="70" r="4.5" fill="#60a5fa" />
          </svg>
          <p className="font-mono text-sm font-bold text-zinc-100">{score}% Risk Index</p>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-zinc-400 font-mono border-t border-white/[0.08] pt-3">
        <span>Pandas · scikit-learn · TensorFlow</span>
        <span className="text-sky-300 font-medium">Web UI Deployed</span>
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
    <div className="w-full h-full p-5 sm:p-6 flex flex-col justify-between bg-gradient-to-br from-[#0b161d] via-[#0d0f17] to-[#0f131f]">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-wider font-semibold text-cyan-300">
          |GHZ⟩ = (|000⟩ + |111⟩) / √2
        </span>
        <button
          type="button"
          onClick={() => setBasis((b) => (b === 'XXX' ? 'XYY' : 'XXX'))}
          className="font-mono text-xs px-3 py-1 rounded-md bg-white/[0.06] hover:bg-white/12 text-zinc-100 border border-white/15 cursor-pointer transition-colors"
        >
          Measure: {basis} ↻
        </button>
      </div>

      <div className="my-auto grid grid-cols-1 sm:grid-cols-12 gap-4 items-center py-4">
        <div className="sm:col-span-7 rounded-xl bg-[#131622] border border-white/10 p-4">
          <svg viewBox="0 0 180 86" className="w-full h-32">
            {[18, 43, 68].map((y, idx) => (
              <g key={y}>
                <text x="6" y={y + 3} fill="#a1a1aa" fontSize="9" fontFamily="monospace">
                  q{idx}
                </text>
                <line x1="24" y1={y} x2="170" y2={y} stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
              </g>
            ))}
            <rect x="42" y="8" width="20" height="20" rx="3" fill="rgba(59,130,246,0.2)" stroke="#60a5fa" strokeWidth="1.4" />
            <text x="52" y="21" textAnchor="middle" fill="#93c5fd" fontSize="10" fontFamily="monospace">
              H
            </text>

            <line x1="92" y1="18" x2="92" y2="50" stroke="#22d3ee" strokeWidth="1.6" />
            <circle cx="92" cy="18" r="3.5" fill="#22d3ee" />
            <circle cx="92" cy="43" r="7" fill="none" stroke="#22d3ee" strokeWidth="1.5" />

            <line x1="132" y1="43" x2="132" y2="75" stroke="#34d399" strokeWidth="1.6" />
            <circle cx="132" cy="43" r="3.5" fill="#34d399" />
            <circle cx="132" cy="68" r="7" fill="none" stroke="#34d399" strokeWidth="1.5" />
          </svg>
        </div>

        <div className="sm:col-span-5 rounded-xl bg-[#131622] border border-white/10 p-4 flex flex-col items-center">
          <svg viewBox="0 0 110 86" className="w-full max-w-[160px] h-28">
            <motion.polygon
              points="55,14 18,70 92,70"
              fill="rgba(34,211,238,0.10)"
              stroke="#22d3ee"
              strokeWidth={isHovered ? '2.4' : '1.5'}
              animate={isHovered ? { opacity: [0.55, 1, 0.55] } : { opacity: 0.85 }}
              transition={{ duration: 1.4, repeat: Infinity }}
            />
            <circle cx="55" cy="14" r="8" fill="#090b11" stroke="#60a5fa" strokeWidth="1.5" />
            <circle cx="18" cy="70" r="8" fill="#090b11" stroke="#22d3ee" strokeWidth="1.5" />
            <circle cx="92" cy="70" r="8" fill="#090b11" stroke="#34d399" strokeWidth="1.5" />
            <text x="55" y="17" textAnchor="middle" fill="#f4f4f5" fontSize="8" fontFamily="monospace">A</text>
            <text x="18" y="73" textAnchor="middle" fill="#f4f4f5" fontSize="8" fontFamily="monospace">B</text>
            <text x="92" y="73" textAnchor="middle" fill="#f4f4f5" fontSize="8" fontFamily="monospace">C</text>
          </svg>
          <span className="font-mono text-xs font-semibold text-sky-300">
            {basis === 'XXX' ? 'Parity = +1' : 'Parity = −1'}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-zinc-400 font-mono border-t border-white/[0.08] pt-3">
        <span>Qiskit · Quantum Secret Sharing</span>
        <span className="text-cyan-400 font-medium">Multipartite Entanglement</span>
      </div>
    </div>
  );
};

/* ============================================================================
   6. ACS SILICON PHOTOVOLTAICS — Animated Cascaded Heterostructure
   ============================================================================ */
const SiliconPvVisual = ({ isHovered }) => (
  <div className="w-full h-full p-5 sm:p-6 flex flex-col justify-between bg-gradient-to-br from-[#0b1815] via-[#0d0f16] to-[#0f131b]">
    <div className="flex items-center justify-between">
      <span className="font-mono text-xs uppercase tracking-wider font-semibold text-sky-300">
        ACS Manuscript · Silicon PV
      </span>
      <span className="font-mono text-xs text-zinc-400">Submitted</span>
    </div>

    <div className="my-auto rounded-xl bg-[#131720] border border-emerald-400/20 p-5 space-y-3">
      <div className="flex items-center justify-between text-xs font-mono text-zinc-300">
        <span>Cascaded Heterostructure Stack</span>
        <span className="text-sky-300 font-semibold">Carrier Separation</span>
      </div>
      <svg viewBox="0 0 280 96" className="w-full h-36">
        {[52, 110, 168].map((x, idx) => (
          <motion.line
            key={x}
            x1={x - 16}
            y1="2"
            x2={x}
            y2="24"
            stroke="#fbbf24"
            strokeWidth="1.8"
            strokeDasharray="3 2"
            animate={isHovered ? { opacity: [0.35, 1, 0.35] } : { opacity: 0.78 }}
            transition={{ duration: 1.1, repeat: Infinity, delay: idx * 0.25 }}
          />
        ))}

        <rect x="14" y="24" width="252" height="16" rx="3" fill="rgba(59,130,246,0.18)" stroke="#60a5fa" strokeWidth="1" />
        <rect x="14" y="42" width="252" height="22" rx="3" fill="rgba(16,185,129,0.18)" stroke="#34d399" strokeWidth="1" />
        <rect x="14" y="66" width="252" height="18" rx="3" fill="rgba(245,158,11,0.18)" stroke="#fbbf24" strokeWidth="1" />

        <text x="140" y="35" textAnchor="middle" fill="#93c5fd" fontSize="8" fontFamily="monospace">Cascaded Hetero-Emitter</text>
        <text x="140" y="56" textAnchor="middle" fill="#6ee7b7" fontSize="8" fontFamily="monospace">c-Si Absorber Layer</text>
        <text x="140" y="78" textAnchor="middle" fill="#fde68a" fontSize="8" fontFamily="monospace">Passivated Back Contact</text>

        <motion.circle
          cx="82"
          r="3.5"
          fill="#34d399"
          animate={isHovered ? { cy: [52, 26] } : { cy: 38 }}
          transition={isHovered ? { duration: 1.2, repeat: Infinity } : {}}
        />
        <motion.circle
          cx="198"
          r="3.5"
          fill="#fbbf24"
          animate={isHovered ? { cy: [52, 76] } : { cy: 62 }}
          transition={isHovered ? { duration: 1.2, repeat: Infinity } : {}}
        />
      </svg>
    </div>

    <div className="flex items-center justify-between text-xs text-zinc-400 font-mono border-t border-white/[0.08] pt-3">
      <span>Gond, S. P.; Tailor, N. K.</span>
      <span className="text-sky-300 font-medium">Clean Energy</span>
    </div>
  </div>
);

/* ============================================================================
   7. ACS DOUBLE-PEROVSKITE PV — Halide Lattice Bandgap Tuner
   ============================================================================ */
const PerovskitePvVisual = ({ isHovered }) => {
  const [halideIdx, setHalideIdx] = useState(1);
  const halides = [
    { name: 'Cl⁻', eg: '2.65 eV', border: 'border-blue-400/40', tint: 'bg-blue-500/18 text-blue-200' },
    { name: 'Br⁻', eg: '2.10 eV', border: 'border-emerald-400/40', tint: 'bg-emerald-500/18 text-indigo-200' },
    { name: 'I⁻', eg: '1.62 eV', border: 'border-amber-400/40', tint: 'bg-amber-500/18 text-violet-200' },
  ];
  const active = halides[halideIdx];

  return (
    <div className="w-full h-full p-5 sm:p-6 flex flex-col justify-between bg-gradient-to-br from-[#0b1815] via-[#0d0f16] to-[#0f131b]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs uppercase tracking-wider font-semibold text-sky-300">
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
                  ? 'bg-zinc-100 text-zinc-950 border-white'
                  : 'bg-white/[0.05] text-zinc-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {h.name}
            </button>
          ))}
        </div>
      </div>

      <div className="my-auto rounded-xl bg-[#131720] border border-emerald-400/20 p-5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-zinc-100">A₂B⁺B³⁺X₆ Octahedral Lattice</span>
          <span className="font-mono text-xs font-semibold text-sky-300">Eg ≈ {active.eg}</span>
        </div>

        <div className="grid grid-cols-4 gap-2.5 py-1">
          {Array.from({ length: 8 }).map((_, idx) => (
            <motion.div
              key={idx}
              animate={isHovered ? { scale: [1, 1.07, 1] } : { scale: 1 }}
              transition={{ duration: 1.3, delay: idx * 0.08, repeat: isHovered ? Infinity : 0 }}
              className={`h-9 rounded-lg border flex items-center justify-center font-mono text-xs font-medium transition-colors ${
                idx % 2 === 0 ? active.tint : 'bg-white/[0.05] text-zinc-300 border-white/10'
              } ${idx % 2 === 0 ? active.border : ''}`}
            >
              {idx % 2 === 0 ? 'B³⁺X₆' : 'B⁺X₆'}
            </motion.div>
          ))}
        </div>

        <p className="text-xs text-zinc-400">
          Select halide ions ({halides.map((h) => h.name).join(' / ')}) to inspect bandgap tuning &amp;
          interface energy alignment.
        </p>
      </div>

      <div className="flex items-center justify-between text-xs text-zinc-400 font-mono border-t border-white/[0.08] pt-3">
        <span>Sharma, S.; Gond, S. P.; Tailor, N. K.</span>
        <span className="text-sky-300 font-medium">Submitted</span>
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
