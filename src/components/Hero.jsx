import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-scroll';
import { FiArrowRight, FiArrowUpRight, FiGithub, FiLinkedin, FiMail, FiMapPin } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import MagneticButton from './MagneticButton';
import ParticlePortrait from './ParticlePortrait';

const Hero = () => {
  const { name, tagline, about, resumeLink, github, linkedin, email, location, profilePic } =
    portfolioData.personal;

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -22]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex items-center pt-28 pb-12 sm:pt-32 sm:pb-14 px-4 sm:px-6 overflow-hidden z-10"
    >
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left: Identity, Role, About Me, CV & Socials */}
        <motion.div style={{ y: textY }} className="md:col-span-7 min-w-0 text-left">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs font-medium text-zinc-300 mb-5"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
            <FiMapPin size={12} className="text-zinc-400" />
            <span>{location}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.04 }}
            className="text-[clamp(2.1rem,4.1vw,3.5rem)] font-bold tracking-[-0.035em] leading-[1.08] text-zinc-50 mb-3"
          >
            {name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="text-lg sm:text-[1.22rem] font-semibold bg-gradient-to-r from-blue-400 via-cyan-300 to-emerald-300 bg-clip-text text-transparent mb-5"
          >
            {tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="text-base sm:text-[17px] text-zinc-400 leading-[1.75] mb-8 max-w-xl"
          >
            {about}
          </motion.p>

          {/* Actions: Explore Projects, CV, Socials */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton>
              <Link
                to="projects"
                smooth={true}
                duration={500}
                offset={-80}
                className="cursor-pointer group inline-flex items-center gap-2.5 bg-zinc-100 text-zinc-950 hover:bg-blue-500 hover:text-white px-6 py-3 rounded-xl font-semibold text-sm sm:text-[15px] transition-colors shadow-lg shadow-black/40"
              >
                <span>Explore Projects</span>
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" size={16} />
              </Link>
            </MagneticButton>

            <MagneticButton>
              <a
                href={resumeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white/[0.05] hover:bg-white/10 border border-white/12 hover:border-white/25 text-zinc-100 px-6 py-3 rounded-xl font-semibold text-sm sm:text-[15px] transition-colors"
              >
                <span>Download CV</span>
                <FiArrowUpRight size={16} className="text-zinc-400" />
              </a>
            </MagneticButton>

            <div className="flex items-center gap-2 sm:ml-2">
              {[
                { href: github, label: 'GitHub', Icon: FiGithub },
                { href: linkedin, label: 'LinkedIn', Icon: FiLinkedin },
                { href: `mailto:${email}`, label: 'Email', Icon: FiMail, noBlank: true },
              ].map(({ href, label, Icon, noBlank }) => (
                <MagneticButton key={label} strength={0.35}>
                  <a
                    href={href}
                    target={noBlank ? undefined : '_blank'}
                    rel={noBlank ? undefined : 'noopener noreferrer'}
                    aria-label={label}
                    className="inline-flex p-3 rounded-xl bg-white/[0.05] border border-white/10 text-zinc-300 hover:text-blue-400 hover:border-blue-400/50 hover:bg-blue-500/10 transition-colors"
                  >
                    <Icon size={18} />
                  </a>
                </MagneticButton>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Right: Particle-Assembling Portrait */}
        <motion.div
          style={{ y: portraitY }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="md:col-span-5 min-w-0 flex justify-center md:justify-end"
        >
          <ParticlePortrait src={profilePic} alt={name} />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
