import { scroller } from 'react-scroll';
import { portfolioData } from '../data/portfolioData';
import { FiGithub, FiLinkedin, FiMail, FiArrowUp, FiArrowUpRight } from 'react-icons/fi';

const QUICK_LINKS = [
  { label: 'Home', to: 'hero' },
  { label: 'Skills', to: 'skills' },
  { label: 'Projects', to: 'projects' },
  { label: 'Contact', to: 'contact' },
];

const Footer = ({ isDetailPage = false, onNavigateHome }) => {
  const { email, linkedin, github, name, tagline, resumeLink } = portfolioData.personal;

  const handleJump = (sectionId) => {
    if (isDetailPage && onNavigateHome) {
      onNavigateHome(sectionId);
      setTimeout(() => {
        scroller.scrollTo(sectionId, { smooth: true, duration: 500, offset: -85 });
      }, 60);
    } else if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      scroller.scrollTo(sectionId, { smooth: true, duration: 500, offset: -85 });
    }
  };

  return (
    <footer className="border-t border-black/10 bg-white/80 backdrop-blur-md relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-8 border-b border-black/10">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-2">
            <h3 className="text-lg font-bold text-[#18181b]">{name}</h3>
            <p className="text-sm font-medium text-[#1d4ed8]">{tagline}</p>
            <p className="text-sm text-[#52525b] max-w-sm leading-relaxed">
              Final-year BS Physics with Specialization student at IIT Jodhpur.
            </p>
          </div>

          {/* Navigation Shortcuts */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#52525b]">
              Navigation
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {QUICK_LINKS.map((item) => (
                <button
                  key={item.to}
                  type="button"
                  onClick={() => handleJump(item.to)}
                  className="text-sm font-medium text-[#3f3f46] hover:text-[#1d4ed8] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
              <a
                href={resumeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-[#3f3f46] hover:text-[#1d4ed8] transition-colors"
              >
                <span>Resume</span>
                <FiArrowUpRight size={13} />
              </a>
            </div>
          </div>

          {/* Socials & Back to Top */}
          <div className="md:col-span-3 flex flex-col md:items-end gap-4">
            <div className="flex items-center gap-2.5">
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-xl bg-[#eef7df] border border-black/10 text-[#18181b] hover:bg-[#18181b] hover:text-white transition-colors"
              >
                <FiGithub size={17} />
              </a>
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-xl bg-[#eef7df] border border-black/10 text-[#18181b] hover:bg-[#1d4ed8] hover:text-white transition-colors"
              >
                <FiLinkedin size={17} />
              </a>
              <a
                href={`mailto:${email}`}
                aria-label="Email"
                className="p-2.5 rounded-xl bg-[#eef7df] border border-black/10 text-[#18181b] hover:bg-[#18181b] hover:text-white transition-colors"
              >
                <FiMail size={17} />
              </a>
            </div>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-white border border-black/10 text-[#18181b] hover:border-[#1d4ed8] hover:text-[#1d4ed8] transition-colors cursor-pointer w-fit"
            >
              <span>Back to top</span>
              <FiArrowUp size={13} />
            </button>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#52525b]">
          <p>© {new Date().getFullYear()} {name}. All rights reserved.</p>
          <p>IIT Jodhpur · Live &amp; Let Live</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
