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
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { FaWindows } from 'react-icons/fa6';
import { portfolioData } from '../data/portfolioData';

const SKILL_ICONS = {
  C: SiC,
  'C++': SiCplusplus,
  Python: SiPython,
  MySQL: SiMysql,
  NumPy: SiNumpy,
  Pandas: SiPandas,
  'scikit-learn': SiScikitlearn,
  TensorFlow: SiTensorflow,
  Keras: SiKeras,
  Qiskit: SiQiskit,
  HTML: SiHtml5,
  CSS: SiCss,
  JavaScript: SiJavascript,
  Git: SiGit,
  GitHub: SiGithub,
  'VS Code': VscVscode,
  'Jupyter Notebook': SiJupyter,
  'Google Colab': SiGooglecolab,
  'GNU/Linux': SiLinux,
  Windows: FaWindows,
};

const ALL_SKILLS = portfolioData.skillGroups.flatMap((g) => g.skills);

const MarqueeRow = ({ items, reverse = false }) => {
  const repeated = [...items, ...items];
  return (
    <div className="w-full max-w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className={`gap-3 py-1.5 ${reverse ? 'animate-marquee-right' : 'animate-marquee-left'}`}>
        {repeated.map((skill, i) => {
          const Icon = SKILL_ICONS[skill];
          return (
            <div
              key={`${skill}-${i}`}
              className="flex-none inline-flex items-center gap-2 px-4 py-2 rounded-xl panel-surface text-sm font-medium text-[#3f3f46] hover:text-[#1d4ed8] hover:border-[#1d4ed8]/40 transition-colors"
            >
              {Icon && <Icon size={15} className="text-[#1d4ed8] shrink-0" />}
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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
      className={`relative overflow-hidden panel-surface rounded-2xl p-6 hover:border-[#1d4ed8]/40 transition-colors duration-300 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(320px circle at ${spotlight.x}px ${spotlight.y}px, rgba(29, 78, 216, 0.06), transparent 70%)`,
        }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2 mb-5">
          <h3 className="text-lg font-bold text-[#18181b]">{group.title}</h3>
          <span className="text-xs font-medium text-[#71717a]">{group.skills.length}</span>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {group.skills.map((skill) => {
            const Icon = SKILL_ICONS[skill];
            return (
              <motion.div
                key={skill}
                whileHover={{ y: -2, scale: 1.04 }}
                transition={{ type: 'spring', stiffness: 440, damping: 20 }}
                className="group/chip inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#eef7df]/75 hover:bg-white border border-black/10 hover:border-[#1d4ed8]/45 text-sm font-medium text-[#18181b] hover:text-[#1d4ed8] transition-colors cursor-default"
              >
                {Icon && (
                  <Icon
                    size={15}
                    className="text-[#52525b] group-hover/chip:text-[#1d4ed8] group-hover/chip:rotate-6 transition-transform duration-200 shrink-0"
                  />
                )}
                <span>{skill}</span>
              </motion.div>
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
  const gridY = useTransform(scrollYProgress, [0, 1], [16, -12]);

  const firstHalf = ALL_SKILLS.slice(0, 10);
  const secondHalf = ALL_SKILLS.slice(10);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-10 sm:py-12 px-4 sm:px-6 max-w-6xl mx-auto w-full min-w-0 overflow-hidden relative z-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="w-full min-w-0"
      >
        <div className="mb-8">
          <h2 className="text-[clamp(1.85rem,3vw,2.35rem)] font-bold text-[#18181b] leading-tight">
            Technical Stack
          </h2>
        </div>

        <div className="marquee-wrapper w-full min-w-0 overflow-hidden space-y-2 mb-9">
          <MarqueeRow items={firstHalf} />
          <MarqueeRow items={secondHalf} reverse />
        </div>

        <motion.div style={{ y: gridY }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
          {skillGroups.map((group, index) => {
            const spanClass =
              index < 2
                ? 'lg:col-span-3'
                : index === 4
                  ? 'md:col-span-2 lg:col-span-2'
                  : 'lg:col-span-2';
            return (
              <SkillGroupCard key={group.id} group={group} index={index} className={spanClass} />
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Skills;
