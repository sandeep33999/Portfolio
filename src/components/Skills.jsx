import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  SiC,
  SiCplusplus,
  SiPython,
  SiMysql,
  SiNumpy,
  SiPandas,
  SiScikitlearn,
  SiTensorflow,
  SiKeras,
  SiQiskit,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiGit,
  SiGithub,
  SiJupyter,
  SiGooglecolab,
  SiLinux,
  SiLatex,
  SiMarkdown,
  SiScala,
  SiDotnet,
  SiAnaconda,
  SiApachespark,
  SiApachehadoop,
  SiNvidia,
  SiFastapi,
  SiFlask,
  SiJsonwebtokens,
  SiOpencv,
  SiApache,
  SiMongodb,
  SiPytorch,
  SiScipy,
} from 'react-icons/si';
import { VscVscode, VscTerminalPowershell } from 'react-icons/vsc';
import { FaWindows, FaAws, FaDatabase } from 'react-icons/fa6';
import { DiMsqlServer } from 'react-icons/di';
import { portfolioData } from '../data/portfolioData';

const SKILL_ICONS = {
  C: SiC,
  'C++': SiCplusplus,
  Python: SiPython,
  Scala: SiScala,
  MySQL: SiMysql,
  'Microsoft SQL Server': DiMsqlServer,
  MongoDB: SiMongodb,
  'Amazon DynamoDB': FaDatabase,
  NumPy: SiNumpy,
  Pandas: SiPandas,
  SciPy: SiScipy,
  'scikit-learn': SiScikitlearn,
  PyTorch: SiPytorch,
  TensorFlow: SiTensorflow,
  Keras: SiKeras,
  OpenCV: SiOpencv,
  CUDA: SiNvidia,
  'Apache Spark': SiApachespark,
  'Apache Hadoop': SiApachehadoop,
  Qiskit: SiQiskit,
  HTML: SiHtml5,
  CSS: SiCss,
  JavaScript: SiJavascript,
  '.NET': SiDotnet,
  PowerShell: VscTerminalPowershell,
  FastAPI: SiFastapi,
  Flask: SiFlask,
  JWT: SiJsonwebtokens,
  AWS: FaAws,
  Apache: SiApache,
  Anaconda: SiAnaconda,
  Git: SiGit,
  GitHub: SiGithub,
  'VS Code': VscVscode,
  'Jupyter Notebook': SiJupyter,
  'Google Colab': SiGooglecolab,
  LaTeX: SiLatex,
  Markdown: SiMarkdown,
  'GNU/Linux': SiLinux,
  Windows: FaWindows,
};

const ALL_SKILLS = portfolioData.skillGroups.flatMap((g) => g.skills);

const MarqueeRow = ({ items, reverse = false }) => {
  const repeated = [...items, ...items];
  return (
    <div className="w-full max-w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className={`gap-2.5 py-1 ${reverse ? 'animate-marquee-right' : 'animate-marquee-left'}`}>
        {repeated.map((skill, i) => {
          const Icon = SKILL_ICONS[skill];
          return (
            <div
              key={`${skill}-${i}`}
              className="flex-none inline-flex items-center gap-2 px-4 py-2 rounded-xl panel-surface text-[0.95rem] font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-main)] transition-colors"
            >
              {Icon && <Icon size={16} className="text-[var(--color-text-main)] dark:text-[var(--accent-sky)] shrink-0" />}
              <span>{skill}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const SkillGroupCard = ({ group, index, className = '' }) => {
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlight({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 1, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.04 }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
      className={`relative overflow-hidden panel-surface panel-surface-interactive rounded-2xl p-5 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${spotlight.x}px ${spotlight.y}px, var(--color-accent-soft), transparent 70%)`,
        }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2 mb-4">
          <h3 className="text-[1.16rem] font-bold text-[var(--color-text-main)]">{group.title}</h3>
          <span className="font-mono text-[0.84rem] font-medium px-2.5 py-0.5 rounded-md bg-[var(--color-surface-alt)] text-[var(--color-text-muted)] border border-[var(--color-border)]">
            {group.skills.length}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {group.skills.map((skill) => {
            const Icon = SKILL_ICONS[skill];
            return (
              <div
                key={skill}
                className="group/chip inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[var(--color-surface-alt)] hover:bg-[var(--color-surface-hover)] border border-[var(--color-border)] text-[0.95rem] font-medium text-[var(--color-text-main)] transition-colors cursor-default"
              >
                {Icon && (
                  <Icon
                    size={16}
                    className="text-[var(--color-text-muted)] group-hover/chip:text-[var(--accent-sky)] transition-colors shrink-0"
                  />
                )}
                <span>{skill}</span>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

const Skills = () => {
  const { skillGroups } = portfolioData;
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const gridY = useTransform(scrollYProgress, [0, 1], [10, -8]);

  const midpoint = Math.ceil(ALL_SKILLS.length / 2);
  const firstHalf = ALL_SKILLS.slice(0, midpoint);
  const secondHalf = ALL_SKILLS.slice(midpoint);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-10 w-full min-w-0 overflow-hidden border-t border-[var(--color-border)]"
    >
      <motion.div
        initial={{ opacity: 1, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.04 }}
        transition={{ duration: 0.35 }}
        className="w-full min-w-0"
      >
        <div className="mb-6">
          <h2 className="text-[clamp(1.6rem,2.6vw,2rem)] font-bold text-[var(--color-text-main)] leading-tight">
            Technical Stack
          </h2>
          {/* <p className="text-[var(--color-text-muted)] text-sm sm:text-base mt-1.5">
            Tools and frameworks across machine learning, data analysis, and quantum cryptography.
          </p> */}
        </div>

        <div className="marquee-wrapper w-full min-w-0 overflow-hidden space-y-2 mb-6">
          <MarqueeRow items={firstHalf} />
          <MarqueeRow items={secondHalf} reverse />
        </div>

        <motion.div style={{ y: gridY }} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {skillGroups.map((group, index) => (
            <SkillGroupCard key={group.id} group={group} index={index} />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Skills;
